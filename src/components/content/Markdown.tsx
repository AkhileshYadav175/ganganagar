import Link from "next/link";
import { Fragment } from "react";
import type { Block, Inline } from "@/lib/markdown";

const DEVANAGARI = /([\u0900-\u097F][\u0900-\u097F\s\d.,;:!?()–-]*[\u0900-\u097F।]?)/;

/** Wraps Hindi runs in lang="hi" (18-Technical-SEO-Checklist §8). */
function Text({ v }: { v: string }) {
  if (!DEVANAGARI.test(v)) return <>{v}</>;
  return (
    <>
      {v.split(DEVANAGARI).map((part, i) =>
        i % 2 ? (
          <span key={i} lang="hi">
            {part}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

export function InlineNodes({ nodes }: { nodes: Inline[] }) {
  return (
    <>
      {nodes.map((n, i) => {
        switch (n.t) {
          case "text":
            return <Text key={i} v={n.v} />;
          case "b":
            return (
              <strong key={i}>
                <InlineNodes nodes={n.c} />
              </strong>
            );
          case "i":
            return (
              <em key={i}>
                <InlineNodes nodes={n.c} />
              </em>
            );
          case "a":
            return n.href.startsWith("/") ? (
              <Link key={i} href={n.href}>
                <InlineNodes nodes={n.c} />
              </Link>
            ) : (
              <a key={i} href={n.href} target="_blank" rel="noopener noreferrer">
                <InlineNodes nodes={n.c} />
              </a>
            );
        }
      })}
    </>
  );
}

export type Directives = Record<string, (arg?: string) => React.ReactNode>;

/** Renders parsed Markdown blocks. Styling lives in `.prose-site` (globals.css). */
export default function Markdown({ blocks, directives = {} }: { blocks: Block[]; directives?: Directives }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.t) {
          case "h": {
            const H = b.level === 2 ? "h2" : "h3";
            return (
              <H key={i} id={b.id}>
                <InlineNodes nodes={b.c} />
              </H>
            );
          }
          case "p":
            return (
              <p key={i}>
                <InlineNodes nodes={b.c} />
              </p>
            );
          case "ul":
          case "ol": {
            const L = b.t;
            return (
              <L key={i}>
                {b.items.map((it, j) => (
                  <li key={j} id={it.id}>
                    <InlineNodes nodes={it.c} />
                  </li>
                ))}
              </L>
            );
          }
          case "table":
            return (
              <div key={i} className="table-wrap" role="region" aria-label="Table" tabIndex={0}>
                <table data-cols={b.head.length}>
                  <thead>
                    <tr>
                      {b.head.map((c, j) => (
                        <th key={j} scope="col">
                          <InlineNodes nodes={c} />
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((r, j) => (
                      <tr key={j}>
                        {r.map((c, k) => (
                          <td key={k}>
                            <InlineNodes nodes={c} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "directive": {
            const render = directives[b.name];
            return render ? <div key={i} className="not-prose">{render(b.arg)}</div> : null;
          }
        }
      })}
    </>
  );
}
