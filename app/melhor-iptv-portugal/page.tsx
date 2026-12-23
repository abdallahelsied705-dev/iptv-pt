import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { SiteHeader } from "@/components/site-header";
import { HeroSection } from "@/components/hero-section";
import { ChristmasOffer } from "@/components/christmas-offer";
import { PricingSection } from "@/components/pricing-section";
import { DeviceMarquee } from "@/components/device-marquee";
import { MelhorGuideSection, providers } from "@/components/melhor-guide-section";
import { HowItWorksSection } from "@/components/how-it-works-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { FaqSection } from "@/components/faq-section";
import { CtaSection } from "@/components/cta-section";
import { SiteFooter } from "@/components/site-footer";
import { productSchema } from "@/components/pricing-structured-data";

const PATH = "/melhor-iptv-portugal";
const URL = `${siteConfig.url}${PATH}`;
const TITLE = "Melhor IPTV Portugal 2027: Comparámos 11 Serviços e Preços";
const DESCRIPTION =
  "Melhor IPTV em Portugal: comparámos preços, teste grátis, reembolso e ecrãs de 11 serviços. Vê os critérios que contam e testa antes de pagar.";
const HERO_IMAGE = "melhor-iptv-portugal";
const HERO_ALT = "Melhor IPTV Portugal: comparação de planos IPTV numa Smart TV, com o plano escolhido assinalado a verde";

export const metadata: Metadata = {
  ...pageMetadata({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    image: { url: `/images/${HERO_IMAGE}-1200.webp`, width: 1200, height: 1050, alt: HERO_ALT, type: "image/webp" },
  }),
  title: { absolute: TITLE },
};

// Perguntas do Google ("Outras perguntas") e do Quora para "melhor iptv portugal", com resposta direta.
const melhorFaqs = [
  {
    q: "Qual é o melhor IPTV em Portugal?",
    a: "O melhor IPTV Portugal é o que mantém os canais portugueses e o futebol estáveis nas horas de pico, deixa testar antes de pagar, publica uma política de reembolso com prazo e tem suporte em português. Pelos preços publicados, um bom serviço custa entre 9 € e 15 € por mês, ou entre 45 € e 80 € por ano.",
  },
  {
    q: "Qual é o melhor serviço de IPTV em Portugal segundo o Reddit?",
    a: "No Reddit não há um serviço consensual: os utilizadores mudam quando a qualidade cai. O conselho mais repetido é testar antes de pagar, evitar planos vitalícios e anuais muito baratos e preferir fornecedores com suporte rápido por WhatsApp.",
  },
  {
    q: "Como escolher um serviço de IPTV confiável em Portugal?",
    a: "Confirma por nome os canais que vês, faz o teste num jogo grande ou em horário nobre, verifica se há política de reembolso escrita e mede a rapidez do suporte durante o teste. Começa com um plano de 1 ou 3 meses antes de pagar um ano.",
  },
  {
    q: "IPTV barato em Portugal vale a pena?",
    a: "Um preço baixo não é mau por si: vários serviços cobram 9 € a 10 € por mês. O risco está nos planos vitalícios e nos anuais muito abaixo de 40 €, que costumam ter servidores com utilizadores a mais e cortam nos jogos grandes.",
  },
  {
    q: "Quais serviços de IPTV têm os preços mais atrativos em Portugal?",
    a: "Na nossa comparação de dezembro de 2026, os planos anuais para 1 ecrã vão de 44,63 € a 79,99 €, e os mensais de 8,99 € a 15 €. A IPTV PT custa 15 € por mês ou 62 € por ano, cerca de 5,17 € por mês, sem fidelização.",
  },
  {
    q: "Qual é o melhor programa ou app para IPTV?",
    a: "Na Fire TV Stick e na Android TV, o TiviMate; no telemóvel e no tablet, o IPTV Smarters Pro; nas Smart TV Samsung e LG, o IBO Player. No PC, o IPTV Smarters Pro ou o VLC para listas M3U.",
  },
  {
    q: "Onde posso assistir futebol em IPTV em Portugal?",
    a: "Num serviço de IPTV com os canais desportivos portugueses e internacionais, como a IPTV PT, que inclui a Liga Portugal, a Liga dos Campeões e as grandes ligas europeias, com Catch-Up para os jogos que perdeste.",
  },
  {
    q: "O IPTV é legal em Portugal?",
    a: "A tecnologia IPTV é legal: é a mesma que a MEO, a NOS e a Vodafone usam. O que define se um serviço é legal são os direitos de transmissão dos canais que distribui, regulados pelo Código do Direito de Autor e dos Direitos Conexos. Antes de assinar, confirma os termos do fornecedor.",
  },
  {
    q: "Quanto custa a assinatura do IPTV em Portugal?",
    a: "Entre 8,99 € e 15 € por mês, ou entre 44,63 € e 79,99 € por ano para 1 ecrã, segundo os preços publicados por 11 serviços em dezembro de 2026. Na IPTV PT: 15 € por mês, 32 € por 3 meses, 42 € por 6 meses ou 62 € por ano.",
  },
];

export default function MelhorIptvPortugalPage() {
  const webPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${URL}#webpage`,
    url: URL,
    name: TITLE,
    description: DESCRIPTION,
    inLanguage: "pt-PT",
    isPartOf: { "@type": "WebSite", url: siteConfig.url, name: siteConfig.brand },
    about: { "@type": "Thing", name: "Melhor IPTV Portugal" },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${siteConfig.url}/images/${HERO_IMAGE}-1200.webp`,
      width: 1200,
      height: 1050,
      caption: HERO_ALT,
    },
    mainEntity: {
      "@type": "ItemList",
      name: "Serviços de IPTV em Portugal comparados (dezembro de 2026)",
      itemListElement: providers.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: `${p.name}: 1 mês ${p.month}, 12 meses ${p.year}, teste ${p.trial}, reembolso ${p.refund}`,
      })),
    },
    datePublished: "2026-09-15",
    dateModified: "2026-12-23",
  };
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "Melhor IPTV Portugal", item: URL },
    ],
  };
  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: melhorFaqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
  const product = productSchema(`${siteConfig.url}/planos`);

  return (
    <>
      {[webPage, breadcrumb, product, faqPage].map((data, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
      ))}
      <SiteHeader />
      <main>
        <HeroSection
          eyebrow="COMPARAÇÃO DE 11 SERVIÇOS · 2027"
          title="Melhor IPTV Portugal: compara antes de pagar."
          lead={
            <>
              Preços, teste grátis, reembolso e ecrãs de 11 serviços lado a lado, com os critérios que
              separam um bom IPTV de um que corta no primeiro jogo.
            </>
          }
          primaryCta={{ href: "#guia", label: "Ver comparação" }}
          secondaryCta={{ href: "#planos", label: "Ver os nossos planos" }}
          trust={["Dados públicos", "Teste grátis 3 h", "Reembolso 7 dias"]}
          image={HERO_IMAGE}
          imageAlt={HERO_ALT}
          visualLabel="Comparação de serviços IPTV numa Smart TV"
        />
        <div className="xo-section shell" role="region" aria-label="Oferta de Natal">
          <ChristmasOffer />
        </div>
        <MelhorGuideSection />
        <PricingSection showDetailsLink />
        <DeviceMarquee />
        <HowItWorksSection />
        <TestimonialsSection />
        <FaqSection items={melhorFaqs} heading="Perguntas frequentes sobre o melhor IPTV em Portugal." />
        <CtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
