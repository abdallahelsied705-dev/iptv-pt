import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { Fragment } from "react";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { BlogCover } from "@/components/blog-cover";
import { coverAlt } from "@/lib/cover-alts";
import { ArticleBlock, headingId } from "@/components/article-paragraph";
import { blogPosts, isPublished, getPublishedPosts } from "@/lib/site-data";
import { siteConfig } from "@/config/site";

// Renderizado a cada pedido: um artigo agendado fica acessível assim que a
// data chega. Com ISR a página ficava presa em 404 depois da data.
export const dynamic = "force-dynamic";

export async function generateMetadata(
  props: PageProps<"/blog/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post || !isPublished(post)) return {};
  return pageMetadata({
    title: post.seoTitle ?? post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.cover ? { url: post.cover, width: 1200, height: 675, alt: coverAlt(post.cover, post.title) } : undefined,
    article: { publishedTime: post.date, modifiedTime: post.updated ?? post.date },
  });
}


export default async function BlogPostPage(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post || !isPublished(post)) notFound();

  const others = getPublishedPosts().filter((p) => p.slug !== post.slug);
  const sameCategory = others.filter((p) => p.category === post.category);
  const rest = others.filter((p) => p.category !== post.category);
  const ranked = [...sameCategory, ...rest];
  const related = ranked.slice(0, 2);
  // "Lê também": mais um artigo próximo, que não esteja já no fim nem ligado no próprio texto.
  const contentText = JSON.stringify(post.content);
  const alsoRead = ranked.slice(2).find((p) => !contentText.includes(`/blog/${p.slug}`));

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    ...(post.cover
      ? {
          image: {
            "@type": "ImageObject",
            url: post.cover.startsWith("http") ? post.cover : `${siteConfig.url}${post.cover}`,
            width: 1200,
            height: 675,
            caption: coverAlt(post.cover, post.title),
          },
        }
      : {}),
    inLanguage: "pt-PT",
    author: { "@type": "Organization", name: siteConfig.brand, url: siteConfig.url },
    publisher: {
      "@type": "Organization",
      name: siteConfig.brand,
      url: siteConfig.url,
      logo: { "@type": "ImageObject", url: `${siteConfig.url}/images/logo-icon.png` },
    },
    mainEntityOfPage: `${siteConfig.url}/blog/${post.slug}`,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${siteConfig.url}/blog` },
      { "@type": "ListItem", position: 3, name: post.title, item: `${siteConfig.url}/blog/${post.slug}` },
    ],
  };

  // Só os h3 que são perguntas reais ("?") seguidos de p entram no FAQPage;
  // os links markdown [texto](/url) ficam só com o texto.
  const plainText = (t: string) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
  const articleFaqs: { q: string; a: string }[] = [];
  post.content.forEach((block, i) => {
    if (block.type === "h3" && block.text.trim().endsWith("?")) {
      const next = post.content[i + 1];
      if (next?.type === "p") articleFaqs.push({ q: plainText(block.text), a: plainText(next.text) });
    }
  });
  const faqSchema = articleFaqs.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: articleFaqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  } : null;

  // A caixa "Já sabes que plano queres?" entra a meio do artigo, mas sempre
  // antes de um h2, para nunca separar um título do seu parágrafo.
  const middle = Math.ceil(post.content.length / 2);
  const nextH2 = post.content.findIndex((b, i) => i >= middle && b.type === "h2");
  const splitIndex = nextH2 === -1 ? post.content.length : nextH2;
  const firstHalf = post.content.slice(0, splitIndex);
  const secondHalf = post.content.slice(splitIndex);

  // Índice: os h2 do artigo, com âncoras (só quando há 3 ou mais secções).
  const toc = post.content.flatMap((b) => (b.type === "h2" ? [{ id: headingId(b.text), text: plainText(b.text) }] : []));

  // "Lê também" a ~3/4 do artigo: antes do h2 da segunda metade mais perto do meio dela
  // (nunca separa um título do seu parágrafo). Sem h2 lá, vai para o fim do texto.
  const h2s = secondHalf.flatMap((b, i) => (b.type === "h2" && i > 0 ? [i] : []));
  const target = secondHalf.length / 2;
  const alsoIndex = h2s.length > 0
    ? h2s.reduce((a, c) => (Math.abs(c - target) < Math.abs(a - target) ? c : a))
    : secondHalf.length;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {faqSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      )}
      <SiteHeader />
      <main>
        <article className="section shell article">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Início</Link> / <Link href="/blog">Blog</Link> / <span>{post.title}</span>
          </nav>
          <span className="blog-category">{post.category}</span>
          <h1 className="page-title">{post.title}</h1>
          <p className="blog-meta">
            {new Date(post.date).toLocaleDateString("pt-PT", { day: "2-digit", month: "long", year: "numeric" })}
            {" · "}{post.readingTime} de leitura
            {post.updated && post.updated !== post.date && (
              <>
                {" · "}Atualizado a{" "}
                <time dateTime={post.updated}>
                  {new Date(post.updated).toLocaleDateString("pt-PT", { day: "2-digit", month: "long", year: "numeric" })}
                </time>
              </>
            )}
          </p>
          {post.answer && (
            <aside className="article-answer" aria-label="Resposta rápida">
              <strong>Resposta rápida</strong>
              <p>{post.answer}</p>
            </aside>
          )}
          <BlogCover post={post} variant="article" priority />

          {toc.length >= 3 && (
            <nav className="article-toc" aria-label="Índice do artigo">
              <strong>Neste artigo</strong>
              <ol>
                {toc.map((t) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`}>{t.text}</a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <div className="article-body">
            {firstHalf.map((block, i) => (
              <ArticleBlock key={i} block={block} />
            ))}
          </div>

          {secondHalf.length > 0 && (
            <div className="article-inline-cta">
              <span>💬 Já sabes que plano queres?</span>
              <Link href="/planos">Ver planos e preços <span>→</span></Link>
            </div>
          )}

          <div className="article-body">
            {secondHalf.map((block, i) => (
              <Fragment key={i}>
                {i === alsoIndex && alsoRead && (
                  <aside className="article-also" aria-label="Lê também">
                    <span>📖 Lê também</span>
                    <Link href={`/blog/${alsoRead.slug}`}>{alsoRead.title} <span aria-hidden="true">→</span></Link>
                  </aside>
                )}
                <ArticleBlock block={block} />
              </Fragment>
            ))}
            {alsoIndex === secondHalf.length && alsoRead && (
              <aside className="article-also" aria-label="Lê também">
                <span>📖 Lê também</span>
                <Link href={`/blog/${alsoRead.slug}`}>{alsoRead.title} <span aria-hidden="true">→</span></Link>
              </aside>
            )}
          </div>

          <div className="article-cta">
            <p>Já sabes o que precisas? Consulta os nossos planos e preços.</p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link className="button primary" href="/planos">Ver planos <span>→</span></Link>
              <Link className="button secondary" href="/contacto">Tenho dúvidas</Link>
            </div>
          </div>

          {related.length > 0 && (
            <div className="related-posts">
              <h2>Continua a ler</h2>
              <div className="blog-grid">
                {related.map((r) => (
                  <Link key={r.slug} href={`/blog/${r.slug}`} className="blog-card">
                    <BlogCover post={r} />
                    <span className="blog-category">{r.category}</span>
                    <h3>{r.title}</h3>
                    <p>{r.excerpt}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
