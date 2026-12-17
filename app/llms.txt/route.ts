import { siteConfig } from "@/config/site";
import { contactInfo, getPublishedPosts, pricingPlans } from "@/lib/site-data";

// Gerado a cada pedido, como o sitemap: artigos agendados entram no dia da publicação.
export const dynamic = "force-dynamic";

// Uma linha nunca pode quebrar a lista Markdown.
const oneLine = (s: string) => s.replace(/\s+/g, " ").trim();

export function GET() {
  const u = siteConfig.url;

  const plans = pricingPlans
    .map(
      (p) =>
        `- ${p.name} (${p.durationLabel}): €${p.devicePrices[1]} para 1 dispositivo, €${p.devicePrices[2]} para 2, €${p.devicePrices[3]} para 3`,
    )
    .join("\n");

  const posts = getPublishedPosts()
    .map((p) => `- [${oneLine(p.title)}](${u}/blog/${p.slug}): ${oneLine(p.excerpt)}`)
    .join("\n");

  const body = `# ${siteConfig.brand} (${siteConfig.brandAlt})

> ${oneLine(siteConfig.description)}

Serviço de IPTV para Portugal (${siteConfig.domain}), em português de Portugal. Contacto: WhatsApp ${contactInfo.whatsapp}, e-mail ${contactInfo.email}. ${contactInfo.address}.

Preços por período e número de dispositivos:
${plans}

## Páginas principais

- [Início](${u}/): apresentação do serviço, canais, dispositivos e perguntas frequentes
- [Planos e preços](${u}/planos): os quatro planos, preços por número de dispositivos e o que inclui
- [Aplicações IPTV](${u}/aplicacoes): aplicações compatíveis e qual escolher para cada dispositivo
- [Dispositivos](${u}/dispositivos): como instalar o IPTV em Smart TV Samsung ou LG, Fire TV Stick, Android TV Box, iPhone, iPad e Apple TV, Android, Windows ou Mac e MAG Box
- [Contacto](${u}/contacto): WhatsApp, Telegram e e-mail do suporte
- [Sobre nós](${u}/sobre-nos): quem somos e como trabalhamos

## Perfis oficiais

${siteConfig.social.map((s) => `- [${s.label}](${s.url})`).join("\n")}

## Artigos do blog

${posts}

## Optional

- [Termos e condições](${u}/termos-e-condicoes)
- [Política de privacidade](${u}/politica-de-privacidade)
- [Política de reembolso](${u}/politica-de-reembolso)
- [Sitemap](${u}/sitemap.xml)
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600",
    },
  });
}

// Pedidos HEAD (verificadores e alguns bots) recebem os mesmos cabeçalhos, sem corpo.
export function HEAD() {
  const res = GET();
  return new Response(null, { status: res.status, headers: res.headers });
}
