import Link from "next/link";
import { blogPosts, getPublishedPosts, isPublished } from "@/lib/site-data";
import { Reveal } from "@/components/reveal";
import { BlogCover } from "@/components/blog-cover";

// `href` = página fora do blog (sem artigo correspondente).
const essentialGuides: { slug: string; label: string; href?: string }[] = [
  { slug: "quanto-custa-iptv-portugal-2026", label: "Quanto custa o IPTV em Portugal" },
  { slug: "melhor-iptv-portugal", label: "Como escolher o melhor IPTV em Portugal", href: "/melhor-iptv-portugal" },
  { slug: "como-instalar-iptv-smart-tv", label: "Instalar IPTV na Smart TV Samsung e LG" },
  { slug: "melhores-apps-iptv-smart-tv-2026", label: "Melhores apps IPTV para Smart TV" },
  { slug: "iptv-firestick-portugal", label: "IPTV no Firestick passo a passo" },
  { slug: "liga-portugal-iptv-2026", label: "Ver a Liga Portugal com IPTV" },
  { slug: "sport-tv-eleven-benfica-tv-iptv", label: "Sport TV, Eleven e Benfica TV com IPTV" },
  { slug: "iptv-e-legal-em-portugal", label: "IPTV é legal em Portugal?" },
  { slug: "m3u-vs-xtream-codes", label: "M3U ou Xtream Codes: a diferença" },
  { slug: "guia-definitivo-iptv-portugal-2026", label: "Guia completo de IPTV em Portugal" },
];

export function BlogPreviewSection() {
  const guides = essentialGuides.filter((g) => {
    if (g.href) return true;
    const post = blogPosts.find((p) => p.slug === g.slug);
    return post && isPublished(post);
  });
  const latest = getPublishedPosts().slice(0, 3);
  return (
    <section className="section dark" id="blog-preview">
      <div className="shell">
        <Reveal>
          <div className="split split-align-start">
            <div>
              <p className="eyebrow">BLOG IPTV PT</p>
              <h2>Guias e novidades sobre IPTV em Portugal.</h2>
            </div>
            <Link className="button secondary" href="/blog">Ver todos os artigos</Link>
          </div>
        </Reveal>
        <div className="blog-grid">
          {latest.map((post, index) => (
            <Reveal key={post.slug} delay={index * 70}>
              <Link href={`/blog/${post.slug}`} className="blog-card">
                <BlogCover post={post} />
                <span className="blog-category">{post.category}</span>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <span className="blog-meta">{post.readingTime} de leitura</span>
              </Link>
            </Reveal>
          ))}
        </div>
        {guides.length > 0 && (
          <nav className="essential-guides" aria-label="Guias essenciais de IPTV">
            <h3>Guias essenciais</h3>
            <ul>
              {guides.map((g) => (
                <li key={g.slug}>
                  <Link href={g.href ?? `/blog/${g.slug}`}>{g.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </section>
  );
}
