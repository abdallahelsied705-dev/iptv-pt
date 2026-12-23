import { faqs } from "@/lib/site-data";
import { Reveal } from "@/components/reveal";
import { withYear } from "@/lib/year";

type FaqItem = { q: string; a: string };

export function FaqSection({
  items = faqs,
  heading = "Perguntas frequentes sobre IPTV Portugal.",
}: { items?: readonly FaqItem[]; heading?: string } = {}) {
  // Só as FAQ gerais falam do "ano corrente"; as FAQ das landing pages têm datas reais.
  const fix = items === faqs ? withYear : (t: string) => t;
  return (
    <section className="section shell" id="faq">
      <Reveal>
        <p className="eyebrow">PERGUNTAS FREQUENTES</p>
        <h2>{heading}</h2>
      </Reveal>
      <div className="faq-list">
        {items.map((item, index) => (
          <Reveal key={fix(item.q)} delay={index * 50}>
            <details className="faq-item">
              <summary>{fix(item.q)}</summary>
              <p>{fix(item.a)}</p>
            </details>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
