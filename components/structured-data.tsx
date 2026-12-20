import { productSchema } from "@/components/pricing-structured-data";
import { contactInfo, faqs } from "@/lib/site-data";
import { siteConfig } from "@/config/site";

export function StructuredData() {
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.brand,
    alternateName: siteConfig.brandAlt,
    url: siteConfig.url,
  };

  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.brand,
    url: siteConfig.url,
    alternateName: siteConfig.brandAlt,
    sameAs: siteConfig.social.map((s) => s.url),
    logo: `${siteConfig.url}/images/logo-icon.png`,
    email: contactInfo.email,
    address: { "@type": "PostalAddress", addressLocality: contactInfo.city, addressCountry: contactInfo.country },
  };

  // Atualizar quando o conteúdo da homepage mudar de verdade.
  const webPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${siteConfig.url}/#webpage`,
    url: siteConfig.url,
    name: "IPTV Portugal 2026: Preços desde €15/mês e +25.000 Canais",
    inLanguage: "pt-PT",
    isPartOf: { "@type": "WebSite", url: siteConfig.url, name: siteConfig.brand },
    about: { "@type": "Thing", name: "IPTV Portugal" },
    // Imagem principal com URL fixo (o <img> do Next muda de URL a cada deploy).
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${siteConfig.url}/images/iptv-portugal-smart-tv-1200.webp`,
      width: 1200,
      height: 1050,
      caption: "IPTV Portugal numa Smart TV: futebol, Fórmula 1 e outros canais desportivos em direto",
    },
    datePublished: "2026-09-20",
    dateModified: "2026-12-19",
  };

  const product = productSchema(`${siteConfig.url}/planos`);

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPage) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(product) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPage) }} />
    </>
  );
}
