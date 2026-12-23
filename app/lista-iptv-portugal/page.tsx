import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { SiteHeader } from "@/components/site-header";
import { HeroSection } from "@/components/hero-section";
import { ChristmasOffer } from "@/components/christmas-offer";
import { PricingSection } from "@/components/pricing-section";
import { DeviceMarquee } from "@/components/device-marquee";
import { ListaGuideSection, channelGroups } from "@/components/lista-guide-section";
import { HowItWorksSection } from "@/components/how-it-works-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { FaqSection } from "@/components/faq-section";
import { CtaSection } from "@/components/cta-section";
import { SiteFooter } from "@/components/site-footer";
import { productSchema } from "@/components/pricing-structured-data";

const PATH = "/lista-iptv-portugal";
const URL = `${siteConfig.url}${PATH}`;
const TITLE = "Lista IPTV Portugal 2027: Canais PT, M3U e Teste Grátis";
const DESCRIPTION =
  "Lista IPTV Portugal com +60 canais portugueses e +80 de desporto, em M3U ou Xtream, atualizada por nós. Grátis vs. paga, apps e teste de 3 horas.";
const HERO_IMAGE = "lista-iptv-portugal";
const HERO_ALT = "Lista IPTV Portugal aberta numa Smart TV e no telemóvel, com os canais organizados por grupo: desporto, filmes, séries, notícias e infantis";

export const metadata: Metadata = {
  ...pageMetadata({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    image: { url: `/images/${HERO_IMAGE}-1200.webp`, width: 1200, height: 1050, alt: HERO_ALT, type: "image/webp" },
  }),
  title: { absolute: TITLE },
};

// Perguntas do Google ("Outras perguntas") para "lista iptv portugal" e variações, com resposta direta.
const listaFaqs = [
  {
    q: "Onde posso encontrar uma lista IPTV em Portugal?",
    a: "Tens duas opções. Listas M3U públicas, no GitHub e noutros sites, que só reúnem os canais gratuitos, como os da RTP. Ou uma lista paga de um fornecedor identificável, como a lista IPTV Portugal da IPTV PT, com mais de 60 canais portugueses, desporto, filmes e séries, atualizada e com suporte em português.",
  },
  {
    q: "Existe IPTV legal em Portugal?",
    a: "Sim. A tecnologia IPTV é legal: é a mesma que a MEO, a NOS e a Vodafone usam nas suas boxes. Também são legais as apps oficiais, como a RTP Play, e as listas que só juntam streams gratuitos oficiais. O que define se um serviço é legal são os direitos de transmissão dos canais que distribui; antes de assinar, confirma os termos do fornecedor.",
  },
  {
    q: "Onde encontrar listas IPTV M3U gratuitas?",
    a: "Listas M3U gratuitas com canais abertos aparecem no GitHub e em sites de listas públicas. Funcionam enquanto os links oficiais não mudam e não incluem canais pagos. As listas grátis com canais pagos, partilhadas no Telegram ou em fóruns, cortam com frequência e não têm qualquer suporte.",
  },
  {
    q: "A lista é atualizada?",
    a: "Sim. A lista é atualizada por nós no servidor: quando um canal muda de link ou entra um canal novo, a alteração chega à tua app sozinha. Não precisas de procurar uma lista nova nem de voltar a configurar nada.",
  },
  {
    q: "Qual é a melhor app para abrir uma lista IPTV?",
    a: "Na Fire TV Stick e na Android TV, o TiviMate. No telemóvel, no tablet e no PC, o IPTV Smarters Pro. Nas Smart TV Samsung e LG, o IBO Player. O VLC abre listas M3U no computador, mas não mostra o guia de programação.",
  },
  {
    q: "Como ver uma lista IPTV no VLC?",
    a: "Abre o VLC, vai a Media › Abrir fluxo de rede, cola o link M3U e carrega em Reproduzir. Os canais aparecem na lista de reprodução. Serve para testar a lista; para o dia a dia, uma app IPTV com guia de programação é mais prática.",
  },
  {
    q: "Posso usar a mesma lista em várias TVs?",
    a: "Podes instalar a lista em vários aparelhos, mas só vês em simultâneo no número de ecrãs do teu plano: 1, 2 ou 3. Para 2 ecrãs, o plano mensal custa €25; para 3 ecrãs, €35.",
  },
  {
    q: "Como aderir à lista IPTV Portugal?",
    a: "Escolhe um plano ou pede o teste grátis de 3 horas por WhatsApp. Recebes o link M3U e o login Xtream em poucos minutos, instalas uma app IPTV no teu aparelho, colas os dados e os canais aparecem organizados por grupo.",
  },
];

export default function ListaIptvPortugalPage() {
  const webPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${URL}#webpage`,
    url: URL,
    name: TITLE,
    description: DESCRIPTION,
    inLanguage: "pt-PT",
    isPartOf: { "@type": "WebSite", url: siteConfig.url, name: siteConfig.brand },
    about: { "@type": "Thing", name: "Lista IPTV Portugal" },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${siteConfig.url}/images/${HERO_IMAGE}-1200.webp`,
      width: 1200,
      height: 1050,
      caption: HERO_ALT,
    },
    mainEntity: {
      "@type": "ItemList",
      name: "Canais portugueses na lista IPTV Portugal",
      itemListElement: channelGroups.map((g, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: `${g.group}: ${g.channels.join(", ")}`,
      })),
    },
    datePublished: "2026-12-18",
    dateModified: "2026-12-23",
  };
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "Lista IPTV Portugal", item: URL },
    ],
  };
  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: listaFaqs.map((item) => ({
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
          eyebrow="LISTA DE CANAIS PORTUGUESES · M3U E XTREAM"
          title="Lista IPTV Portugal: os canais portugueses numa só lista."
          lead={
            <>
              RTP, SIC, TVI, CMTV, desporto, filmes e séries, em M3U ou Xtream Codes, atualizada por
              nós e pronta a colar na tua app. Testa grátis 3 horas antes de pagar.
            </>
          }
          primaryCta={{ href: "#planos", label: "Ver planos" }}
          secondaryCta={{ href: "#guia", label: "Ver a lista" }}
          trust={["+60 canais PT", "M3U e Xtream", "Sem fidelização"]}
          image={HERO_IMAGE}
          imageAlt={HERO_ALT}
          visualLabel="Lista IPTV Portugal em vários dispositivos"
        />
        <div className="xo-section shell" role="region" aria-label="Oferta de Natal">
          <ChristmasOffer />
        </div>
        <ListaGuideSection />
        <PricingSection showDetailsLink />
        <DeviceMarquee />
        <HowItWorksSection />
        <TestimonialsSection />
        <FaqSection items={listaFaqs} heading="Perguntas frequentes sobre listas IPTV em Portugal." />
        <CtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
