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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(product) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPage) }} />
    </>
  );
}
