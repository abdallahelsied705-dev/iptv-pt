import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

type OgImage = { url: string; width: number; height: number; alt: string; type?: string };

export const defaultOgImage: OgImage = {
  url: "/og/share",
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "IPTV Portugal (IPTV PT) — futebol em direto, cinema a pedido e planos desde 15€/mês",
};

/**
 * Metadata for one page: its own canonical, Open Graph and Twitter card.
 * Without this, pages inherit the layout's Open Graph, which points at the homepage.
 */
export function pageMetadata(opts: {
  title: string;
  description: string;
  path: string;
  image?: OgImage;
  article?: { publishedTime: string; modifiedTime: string };
  robots?: Metadata["robots"];
}): Metadata {
  const { title, description, path, image = defaultOgImage, article, robots } = opts;
  const common = {
    title,
    description,
    url: path,
    siteName: siteConfig.brand,
    locale: siteConfig.locale,
    images: [image],
  };
  const openGraph: Metadata["openGraph"] = article
    ? { ...common, type: "article", publishedTime: article.publishedTime, modifiedTime: article.modifiedTime }
    : { ...common, type: "website" };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph,
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
    ...(robots ? { robots } : {}),
  };
}
