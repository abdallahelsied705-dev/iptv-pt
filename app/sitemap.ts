import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getPublishedPosts } from "@/lib/site-data";

// Gerado a cada pedido — artigos agendados entram no sitemap no dia da publicação.
export const dynamic = "force-dynamic";

// Data real da última alteração das páginas fixas (atualizar quando forem editadas).
const PAGES_UPDATED = new Date("2026-12-18");

export default function sitemap(): MetadataRoute.Sitemap {
  const latestPost = getPublishedPosts()
    .map((p) => new Date(p.updated ?? p.date))
    .reduce((a, b) => (b > a ? b : a), PAGES_UPDATED);
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: siteConfig.url,
      lastModified: PAGES_UPDATED,
      changeFrequency: "weekly",
      priority: 1,
      // Sitemap de imagens: URLs fixos dos ficheiros (o <img> do Next usa /_next/image com id do deploy).
      images: ["iptv-portugal-smart-tv-1200.webp", "iptv-portugal-dispositivos-1200.webp", "iptv-portugal-vs-cabo-1200.webp"].map((f) => `${siteConfig.url}/images/${f}`),
    },
    { url: `${siteConfig.url}/planos`, lastModified: PAGES_UPDATED, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteConfig.url}/blog`, lastModified: latestPost, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteConfig.url}/iptv-futebol-portugal`, lastModified: new Date("2026-12-22"), changeFrequency: "weekly", priority: 0.9, images: [`${siteConfig.url}/images/iptv-futebol-portugal-1200.webp`] },
    { url: `${siteConfig.url}/melhor-iptv-portugal`, lastModified: new Date("2026-12-23"), changeFrequency: "weekly", priority: 0.9, images: [`${siteConfig.url}/images/melhor-iptv-portugal-1200.webp`] },
    { url: `${siteConfig.url}/lista-iptv-portugal`, lastModified: new Date("2026-12-23"), changeFrequency: "weekly", priority: 0.9, images: [`${siteConfig.url}/images/lista-iptv-portugal-1200.webp`] },
    { url: `${siteConfig.url}/aplicacoes`, lastModified: PAGES_UPDATED, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteConfig.url}/dispositivos`, lastModified: PAGES_UPDATED, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteConfig.url}/sobre-nos`, lastModified: PAGES_UPDATED, changeFrequency: "monthly", priority: 0.5 },
    { url: `${siteConfig.url}/contacto`, lastModified: PAGES_UPDATED, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteConfig.url}/termos-e-condicoes`, lastModified: PAGES_UPDATED, changeFrequency: "yearly", priority: 0.3 },
    { url: `${siteConfig.url}/politica-de-privacidade`, lastModified: PAGES_UPDATED, changeFrequency: "yearly", priority: 0.3 },
    { url: `${siteConfig.url}/politica-de-reembolso`, lastModified: PAGES_UPDATED, changeFrequency: "yearly", priority: 0.3 },
  ];

  const blogRoutes: MetadataRoute.Sitemap = getPublishedPosts().map((post) => ({
    url: `${siteConfig.url}/blog/${post.slug}`,
    lastModified: new Date(post.updated ?? post.date),
    changeFrequency: "monthly",
    priority: 0.6,
    ...(post.cover ? { images: [post.cover.startsWith("http") ? post.cover : `${siteConfig.url}${post.cover}`] } : {}),
  }));

  return [...staticRoutes, ...blogRoutes];
}
