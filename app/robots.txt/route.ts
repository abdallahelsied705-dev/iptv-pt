import { siteConfig } from "@/config/site";

// robots.txt escrito à mão para poder incluir a linha Content-Signal
// (contentsignals.org), que o MetadataRoute.Robots do Next.js não suporta.
// Política do dono: pesquisa, respostas de IA e treino de modelos permitidos.
const body = `User-Agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=yes
Allow: /

Host: ${siteConfig.url}
Sitemap: ${siteConfig.url}/sitemap.xml
`;

const headers = {
  "Content-Type": "text/plain; charset=utf-8",
  "Cache-Control": "public, max-age=0, s-maxage=3600",
};

export function GET() {
  return new Response(body, { headers });
}

export function HEAD() {
  return new Response(null, { headers });
}
