import { faqs } from "@/lib/site-data";
import { Reveal } from "@/components/reveal";

type FaqItem = { q: string; a: string };

export function FaqSection({
  items = faqs,
  heading = "Perguntas frequentes sobre IPTV Portugal.",
}: { items?: readonly FaqItem[]; heading?: string } = {}) {
  return (
    <section className="section shell" id="faq">
      <Reveal>
        <p className="eyebrow">PERGUNTAS FREQUENTES</p>
        <h2>{heading}</h2>
      </Reveal>
      <div className="faq-list">
        {items.map((item, index) => (
          <Reveal key={item.q} delay={index * 50}>
            <details className="faq-item">
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
