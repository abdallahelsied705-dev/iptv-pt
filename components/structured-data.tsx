import { productSchema } from "@/components/pricing-structured-data";
import { contactInfo, faqs } from "@/lib/site-data";
import { siteConfig } from "@/config/site";
import { currentYear, homeTitle, withYear } from "@/lib/year";

export function StructuredData() {
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.brand,
    alternateName: siteConfig.brandAltNames,
    url: siteConfig.url,
  };

  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.brand,
    url: siteConfig.url,
    alternateName: siteConfig.brandAltNames,
    sameAs: siteConfig.social.map((s) => s.url),
    logo: `${siteConfig.url}/images/logo-icon.png`,
    email: contactInfo.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: contactInfo.street,
      postalCode: contactInfo.postalCode,
      addressLocality: contactInfo.city,
      addressCountry: contactInfo.country,
    },
    hasMap: contactInfo.mapsUrl,
  };

  // Atualizar quando o conteúdo da homepage mudar de verdade.
  const webPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${siteConfig.url}/#webpage`,
    url: siteConfig.url,
    name: homeTitle(),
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
    // A 1 de janeiro o título e o guia passam a ter o ano novo: conta como modificação.
    dateModified: currentYear() >= 2027 ? `${currentYear()}-01-01` : "2026-12-19",
  };

  const product = productSchema(`${siteConfig.url}/planos`);

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: withYear(item.q),
      acceptedAnswer: { "@type": "Answer", text: withYear(item.a) },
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
