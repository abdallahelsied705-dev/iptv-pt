import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { pricingPlans } from "@/lib/site-data";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PricingSection } from "@/components/pricing-section";
import { ComparisonSection } from "@/components/comparison-section";
import { FaqSection } from "@/components/faq-section";
import { PricingStructuredData } from "@/components/pricing-structured-data";

// Revalida a cada hora: a FAQ geral mostra o ano corrente (muda sozinha a 1 de janeiro).
export const revalidate = 3600;

export const metadata: Metadata = pageMetadata({
  title: "IPTV Portugal Preços 2026: Planos desde €15/mês",
  description:
    "Preços IPTV Portugal para 1, 2 ou 3 ecrãs: mensal desde 15€, trimestral, semestral e anual a 62€. Sem fidelização, com desporto e VOD. Escolhe já.",
  path: "/planos",
});

export default function PlanosPage() {
  return (
    <>
      <PricingStructuredData />
      <SiteHeader />
      <main>
        <section className="section shell" style={{ paddingBottom: 0 }}>
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Início</Link> / <span>Planos</span>
          </nav>
          <p className="eyebrow">PLANOS IPTV PORTUGAL</p>
          <h1 className="page-title">Preços IPTV Portugal: um preço claro para cada forma de ver televisão.</h1>
          <p className="lead" style={{ marginTop: 12, maxWidth: 640 }}>
            Sem fidelização, sem letras pequenas. Escolhe a duração que faz sentido para ti e
            muda de plano sempre que quiseres.
          </p>
        </section>

        <PricingSection />

        <section className="section shell" style={{ paddingTop: 0 }}>
          <h2>Quanto custa o IPTV em Portugal?</h2>
          <p className="section-sub" style={{ maxWidth: 760 }}>
            Para 1 dispositivo, o plano mensal custa 15€, o trimestral 32€, o semestral 42€ e o anual 62€
            (cerca de 5,17€ por mês). Para 2 dispositivos em simultâneo: 25€, 47€, 67€ e 94€. Para 3
            dispositivos: 35€, 80€, 90€ e 150€. Nenhum plano tem fidelização.
          </p>
          <div className="article-table-wrap" style={{ marginTop: 20 }}>
            <table className="article-table">
              <caption>Preços IPTV Portugal por duração e número de dispositivos em simultâneo</caption>
              <thead>
                <tr><th scope="col">Plano</th><th scope="col">1 dispositivo</th><th scope="col">2 dispositivos</th><th scope="col">3 dispositivos</th></tr>
              </thead>
              <tbody>
                {pricingPlans.map((plan) => (
                  <tr key={plan.id}>
                    <th scope="row">{plan.name} ({plan.durationLabel})</th>
                    <td>{plan.devicePrices[1]}€</td>
                    <td>{plan.devicePrices[2]}€</td>
                    <td>{plan.devicePrices[3]}€</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="section shell" style={{ paddingTop: 0 }}>
          <h2>Como comprar IPTV em Portugal, em 3 passos</h2>
          <p className="section-sub" style={{ maxWidth: 760 }}>
            Comprar IPTV connosco demora poucos minutos e não tem fidelização. Se preferires confirmar
            primeiro a estabilidade, pede um teste antes de pagar.
          </p>
          <ol className="section-sub" style={{ maxWidth: 760, marginTop: 16, paddingLeft: 20, lineHeight: 1.7 }}>
            <li>
              <strong>Escolhe a duração e o número de ecrãs</strong> na tabela acima: 1, 2 ou 3
              dispositivos em simultâneo, de 1 a 12 meses.
            </li>
            <li>
              <strong>Envia o pedido pelo WhatsApp</strong> no botão do plano e paga por cartão
              (Visa ou Mastercard) ou, em alternativa, por PayPal.
            </li>
            <li>
              <strong>Recebe os dados de acesso e instala a app</strong> no teu aparelho: vê as{" "}
              <Link href="/aplicacoes">aplicações IPTV compatíveis</Link> e o{" "}
              <Link href="/dispositivos">guia de dispositivos</Link>.
            </li>
          </ol>
        </section>

        <ComparisonSection />
        <FaqSection />

        <section className="section shell center">
          <p className="eyebrow">AINDA COM DÚVIDAS?</p>
          <h2>Consulta os nossos guias antes de decidir.</h2>
          <p className="section-sub">
            Explicamos legalidade, instalação e compatibilidade de dispositivos no nosso blog.
          </p>
          <div className="actions" style={{ justifyContent: "center", marginTop: 28 }}>
            <Link className="button primary" href="/blog">Ver artigos do blog <span>→</span></Link>
            <Link className="button secondary" href="/contacto">Falar com o suporte</Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
