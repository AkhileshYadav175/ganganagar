import { faqs } from "@/lib/content";
import Accordion from "@/components/ui/Accordion";
import { whatsappUrl } from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export default function Faq({
  id,
  items = faqs,
  text = "Distance, timing, fares and vehicles: the answers to what people ask most before booking.",
}: {
  /** Only the home page sets an id: hidden routes stay in the DOM, so ids must be unique site-wide. */
  id?: string;
  items?: { q: string; a: string }[];
  text?: string;
}) {
  return (
    <section id={id} className="container-x mt-24 sm:mt-32">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p data-reveal className="eyebrow">FAQ</p>
          <h2 data-reveal className="h-display mt-3">
            Questions customers <span className="text-saffron-600">ask us</span>
          </h2>
          <p data-reveal className="mt-5 max-w-md text-ink/65">
            {text}
          </p>
          <a
            data-reveal
            href={whatsappUrl("Hi, I have a question about a trip from Sri Ganganagar")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp mt-8"
          >
            <WhatsAppIcon className="size-5" /> Ask us on WhatsApp
          </a>
        </div>

        <Accordion items={items} />
      </div>
    </section>
  );
}
