import { readFileSync } from "node:fs";
import path from "node:path";

/**
 * A small Markdown parser for the page and blog content in src/content/.
 * It supports only what those files use: ## / ### headings (optionally with
 * {#id}), paragraphs, - and 1. lists (an item may end with {#id}), pipe
 * tables, **bold**, *italic*, [links](/path/) and :::directive lines.
 * Everything is parsed at build time, so the full text is in the HTML.
 */

export type Inline =
  | { t: "text"; v: string }
  | { t: "b"; c: Inline[] }
  | { t: "i"; c: Inline[] }
  | { t: "a"; href: string; c: Inline[] };

export type ListItem = { id?: string; c: Inline[] };

export type Block =
  | { t: "h"; level: 2 | 3; id: string; text: string; c: Inline[] }
  | { t: "p"; c: Inline[] }
  | { t: "ul" | "ol"; items: ListItem[] }
  | { t: "table"; head: Inline[][]; rows: Inline[][][] }
  | { t: "directive"; name: string; arg?: string };

export type FaqItem = { q: string; a: Inline[][] };

export type Doc = {
  meta: Record<string, string>;
  blocks: Block[];
  faqs: FaqItem[];
  /** H2 headings, for the "On this page" list */
  toc: { id: string; text: string }[];
};

const CONTENT = path.join(process.cwd(), "src", "content");

export function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/[\s-]+/g, "-");
}

/* ------------------------------- inline ------------------------------- */

const INLINE_RE = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*(.+?)\*\*|\*([^*\s][^*]*?)\*/;

export function parseInline(src: string): Inline[] {
  const out: Inline[] = [];
  let rest = src;
  while (rest) {
    const m = INLINE_RE.exec(rest);
    if (!m) {
      out.push({ t: "text", v: rest });
      break;
    }
    if (m.index > 0) out.push({ t: "text", v: rest.slice(0, m.index) });
    if (m[1] !== undefined) out.push({ t: "a", href: m[2], c: parseInline(m[1]) });
    else if (m[3] !== undefined) out.push({ t: "b", c: parseInline(m[3]) });
    else out.push({ t: "i", c: parseInline(m[4]) });
    rest = rest.slice(m.index + m[0].length);
  }
  return out;
}

export function plain(nodes: Inline[]): string {
  return nodes.map((n) => (n.t === "text" ? n.v : plain(n.c))).join("");
}

/* -------------------------------- blocks ------------------------------- */

const ID_SUFFIX = /\s*\{#([\w-]+)\}\s*$/;
const isFaqHeading = (s: string) => /\bFAQs?\b|frequently asked/i.test(s);
const splitRow = (line: string) =>
  line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((c) => parseInline(c.trim()));

export function parseMarkdown(source: string): Doc {
  const meta: Record<string, string> = {};
  let text = source.replace(/\r\n/g, "\n");

  const fm = /^---\n([\s\S]*?)\n---\n/.exec(text);
  if (fm) {
    for (const line of fm[1].split("\n")) {
      const i = line.indexOf(":");
      if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
    }
    text = text.slice(fm[0].length);
  }

  const lines = text.split("\n");
  const blocks: Block[] = [];
  const faqs: FaqItem[] = [];
  let para: string[] = [];
  let inFaq = false;

  const flush = () => {
    if (para.length) blocks.push({ t: "p", c: parseInline(para.join(" ")) });
    para = [];
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      flush();
      continue;
    }

    const h = /^(#{2,3})\s+(.*)$/.exec(trimmed);
    if (h) {
      flush();
      let title = h[2];
      let id: string | undefined;
      const idm = ID_SUFFIX.exec(title);
      if (idm) {
        id = idm[1];
        title = title.replace(ID_SUFFIX, "");
      }
      if (h[1] === "##" && isFaqHeading(title)) {
        inFaq = true;
        continue;
      }
      if (h[1] === "##") inFaq = false;
      const c = parseInline(title);
      const plainTitle = plain(c);
      blocks.push({ t: "h", level: h[1].length as 2 | 3, id: id ?? slugify(plainTitle), text: plainTitle, c });
      continue;
    }

    // FAQ: "**Question?**" on its own line, answer on the following line(s).
    if (inFaq) {
      const q = /^\*\*(.+)\*\*$/.exec(trimmed);
      if (q) {
        const answer: string[] = [];
        while (i + 1 < lines.length && lines[i + 1].trim()) answer.push(lines[++i].trim());
        faqs.push({ q: q[1], a: answer.map(parseInline) });
        continue;
      }
      // Anything else after the questions is ordinary content again.
      inFaq = false;
    }

    const dir = /^:::(\w+)(?:\s+(.+))?$/.exec(trimmed);
    if (dir) {
      flush();
      blocks.push({ t: "directive", name: dir[1], arg: dir[2]?.trim() });
      continue;
    }

    if (trimmed.startsWith("|")) {
      flush();
      const rows: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) rows.push(lines[i++].trim());
      i--;
      const body = rows.filter((r) => !/^\|[\s:|-]+\|$/.test(r));
      const [head, ...rest] = body.map(splitRow);
      blocks.push({ t: "table", head, rows: rest });
      continue;
    }

    const li = /^(-|\d+\.)\s+(.*)$/.exec(trimmed);
    if (li) {
      flush();
      const kind = li[1] === "-" ? "ul" : "ol";
      const items: ListItem[] = [];
      while (i < lines.length) {
        const m = /^(-|\d+\.)\s+(.*)$/.exec(lines[i].trim());
        if (!m || (m[1] === "-" ? "ul" : "ol") !== kind) break;
        let body = m[2];
        const idm = ID_SUFFIX.exec(body);
        if (idm) body = body.replace(ID_SUFFIX, "");
        items.push({ id: idm?.[1], c: parseInline(body) });
        i++;
      }
      i--;
      blocks.push({ t: kind, items });
      continue;
    }

    para.push(trimmed);
  }
  flush();

  const toc = blocks
    .filter((b): b is Extract<Block, { t: "h" }> => b.t === "h" && b.level === 2)
    .map((b) => ({ id: b.id, text: b.text }));

  return { meta, blocks, faqs, toc };
}

export function loadDoc(kind: "pages" | "blog", slug: string): Doc {
  return parseMarkdown(readFileSync(path.join(CONTENT, kind, `${slug}.md`), "utf8"));
}

/** Plain-text word count, used for reading time. */
export function wordCount(doc: Doc) {
  const parts: string[] = [];
  for (const b of doc.blocks) {
    if (b.t === "h" || b.t === "p") parts.push(b.t === "h" ? b.text : plain(b.c));
    else if (b.t === "ul" || b.t === "ol") b.items.forEach((it) => parts.push(plain(it.c)));
    else if (b.t === "table") [b.head, ...b.rows].forEach((r) => r.forEach((c) => parts.push(plain(c))));
  }
  doc.faqs.forEach((f) => parts.push(f.q, ...f.a.map(plain)));
  return parts.join(" ").split(/\s+/).filter(Boolean).length;
}
