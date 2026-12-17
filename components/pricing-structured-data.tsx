import { PRICES_VALID_FROM, pricingPlans } from "@/lib/site-data";
import { siteConfig } from "@/config/site";

/** Product + Offers partilhado pela página inicial e por /planos. */
export function productSchema(offerUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Subscrição IPTV Portugal",
    description: siteConfig.description,
    image: `${siteConfig.url}/images/og-image.png`,
    sku: "iptv-pt-subscricao",
    brand: { "@type": "Brand", name: siteConfig.brand },
    // Uma oferta por duração e por número de dispositivos (1, 2 ou 3): 12 no total.
    offers: pricingPlans.flatMap((plan) => ([1, 2, 3] as const).map((devices) => ({
      "@type": "Offer",
      name: `Plano ${plan.name} — ${devices} ${devices === 1 ? "dispositivo" : "dispositivos"}`,
      sku: `iptv-pt-${plan.id}-${devices}d`,
      price: plan.devicePrices[devices].replace(",", "."),
      priceCurrency: "EUR",
      validFrom: PRICES_VALID_FROM,
      priceValidUntil: "2027-12-31",
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      url: offerUrl,
      seller: { "@type": "Organization", name: siteConfig.brand, url: siteConfig.url },
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        applicableCountry: "PT",
        returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
        merchantReturnDays: 7,
        returnFees: "https://schema.org/FreeReturn",
        url: `${siteConfig.url}/politica-de-reembolso`,
      },
      // Serviço digital: ativação online, sem envio físico.
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingRate: { "@type": "MonetaryAmount", value: "0", currency: "EUR" },
        shippingDestination: { "@type": "DefinedRegion", addressCountry: "PT" },
        deliveryTime: {
          "@type": "ShippingDeliveryTime",
          handlingTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: 1, unitCode: "DAY" },
          transitTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: 0, unitCode: "DAY" },
        },
      },
    }))),
  };
}

export function PricingStructuredData() {
  const product = productSchema(`${siteConfig.url}/planos`);

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "Planos", item: `${siteConfig.url}/planos` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(product) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
    </>
  );
}
