import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { SiteHeader } from "@/components/site-header";
import { HeroSection } from "@/components/hero-section";
import { ChristmasOffer } from "@/components/christmas-offer";
import { PricingSection } from "@/components/pricing-section";
import { DeviceMarquee } from "@/components/device-marquee";
import { FootballGuideSection } from "@/components/football-guide-section";
import { HowItWorksSection } from "@/components/how-it-works-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { FaqSection } from "@/components/faq-section";
import { CtaSection } from "@/components/cta-section";
import { SiteFooter } from "@/components/site-footer";
import { productSchema } from "@/components/pricing-structured-data";

const PATH = "/iptv-futebol-portugal";
const URL = `${siteConfig.url}${PATH}`;
const TITLE = "IPTV Futebol Portugal: Liga, Champions e Catch-Up desde €15";
const DESCRIPTION =
  "IPTV futebol em Portugal: Liga Portugal, Champions e ligas europeias em direto e em Catch-Up, Full HD/4K, sem fidelização. Planos desde €15/mês.";
const HERO_IMAGE = "iptv-futebol-portugal";
const HERO_ALT = "IPTV futebol Portugal: jogo de futebol em direto numa Smart TV na sala e, ao mesmo tempo, no telemóvel";

export const metadata: Metadata = {
  ...pageMetadata({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    image: { url: `/images/${HERO_IMAGE}-1200.webp`, width: 1200, height: 1050, alt: HERO_ALT, type: "image/webp" },
  }),
  title: { absolute: TITLE },
};

// Perguntas que o Google mostra em "Outras perguntas" para "iptv futebol portugal", com resposta direta.
const footballFaqs = [
  {
    q: "Onde posso ver futebol em IPTV em Portugal?",
    a: "Com o IPTV futebol Portugal da IPTV PT vês a Liga Portugal Betclic, a Liga dos Campeões, a Liga Europa, a Premier League, a LaLiga e a Bundesliga numa só assinatura, desde €15 por mês. Funciona na Smart TV, no Fire TV Stick, numa box Android, no telemóvel e no PC, com uma app IPTV como o TiviMate ou o IPTV Smarters Pro.",
  },
  {
    q: "Qual é o melhor IPTV para ver futebol em Portugal?",
    a: "O melhor IPTV para futebol é o que se mantém estável à hora dos jogos grandes, tem os canais desportivos portugueses em HD, Catch-Up para os jogos que perdeste e suporte em português. Testa sempre numa noite de jogo, no teu próprio ecrã, antes de escolher um plano longo.",
  },
  {
    q: "Existe IPTV com canais desportivos portugueses como a Sport TV e a BTV?",
    a: "Sim. A lista do IPTV Portugal inclui mais de 80 canais de desporto, entre eles os canais desportivos portugueses que transmitem a Liga, os jogos do Benfica em casa e as competições europeias, além de canais internacionais. Se precisas de um canal em concreto, confirma-o durante o teste grátis.",
  },
  {
    q: "Como ver a bola no telemóvel?",
    a: "Instala a app IPTV Smarters Pro no Android ou no iPhone, entra com os dados que te enviamos e abre a categoria de desporto. Para um jogo completo em Full HD, prefere o Wi-Fi: com dados móveis, um jogo gasta vários GB.",
  },
  {
    q: "Qual é a melhor app para ver futebol ao vivo em IPTV?",
    a: "Na Fire TV Stick e na Android TV, o TiviMate é a melhor app para futebol, pelo guia de programação e pelo Catch-Up. No telemóvel e no tablet, o IPTV Smarters Pro. Nas Smart TV Samsung e LG, o IBO Player.",
  },
  {
    q: "Posso ver um jogo que já passou?",
    a: "Sim, com o Catch-Up. Nos canais que o suportam, abres o guia de programação, recuas até à hora do jogo e vês desde o início. O número de dias disponíveis depende do canal.",
  },
  {
    q: "O jogo no IPTV tem atraso em relação à televisão?",
    a: "Tem alguns segundos de diferença, como qualquer transmissão pela internet, incluindo as apps oficiais de streaming. Uma ligação por cabo de rede e 15 a 20 Mbps estáveis por ecrã evitam cortes e mantêm o atraso baixo.",
  },
  {
    q: "Quanto custa ver futebol com IPTV em Portugal?",
    a: "O IPTV Portugal custa €15 por mês, €32 por 3 meses, €42 por 6 meses ou €62 por ano para 1 ecrã, com todo o futebol incluído e sem fidelização. Pelas subscrições oficiais, ver todo o futebol custava 71,47 € por mês em dezembro de 2026.",
  },
];

export default function IptvFutebolPortugalPage() {
  const webPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${URL}#webpage`,
    url: URL,
    name: TITLE,
    description: DESCRIPTION,
    inLanguage: "pt-PT",
    isPartOf: { "@type": "WebSite", url: siteConfig.url, name: siteConfig.brand },
    about: { "@type": "Thing", name: "IPTV futebol Portugal" },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${siteConfig.url}/images/${HERO_IMAGE}-1200.webp`,
      width: 1200,
      height: 1050,
      caption: HERO_ALT,
    },
    datePublished: "2026-12-22",
    dateModified: "2026-12-22",
  };
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "IPTV Futebol Portugal", item: URL },
    ],
  };
  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: footballFaqs.map((item) => ({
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
          eyebrow="IPTV FUTEBOL PORTUGAL · ÉPOCA 2026/27"
          title="IPTV Futebol Portugal: a Liga e a Champions num só plano."
          lead={
            <>
              Todos os jogos em direto em Full HD/4K, com Catch-Up para os que perdeste, na TV ou no
              telemóvel. Sem fidelização e sem pagar três subscrições de desporto.
            </>
          }
          primaryCta={{ href: "#planos", label: "Ver planos" }}
          secondaryCta={{ href: "#guia", label: "Ver competições" }}
          trust={["Liga e Champions", "Catch-Up de jogos", "Sem fidelização"]}
          image={HERO_IMAGE}
          imageAlt={HERO_ALT}
          visualLabel="IPTV futebol Portugal em vários dispositivos"
        />
        <div className="xo-section shell" role="region" aria-label="Oferta de Natal">
          <ChristmasOffer />
        </div>
        <PricingSection showDetailsLink />
        <DeviceMarquee />
        <FootballGuideSection />
        <HowItWorksSection />
        <TestimonialsSection />
        <FaqSection items={footballFaqs} heading="Perguntas frequentes sobre IPTV e futebol em Portugal." />
        <CtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
