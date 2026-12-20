import { Icon } from "@/components/icon";
import { StaticPicture } from "@/components/static-picture";
import { coverAlt } from "@/lib/cover-alts";
import type { BlogPost } from "@/lib/site-data";

/** Largura real da imagem no ecrã: cartões numa grelha de 3 (1 coluna até 900px); capa do artigo até 780px. */
const SIZES = {
  card: "(max-width: 900px) 100vw, 360px",
  article: "(max-width: 820px) 100vw, 780px",
};

export function BlogCover({
  post,
  priority = false,
  variant = "card",
}: {
  post: BlogPost;
  priority?: boolean;
  variant?: "card" | "article";
}) {
  const imgClass = variant === "article" ? "article-cover-img" : "blog-card-img";
  // Capas locais (/images/x.webp) com variantes geradas; URLs externos ficam como estão.
  if (post.cover && post.cover.startsWith("/images/") && post.cover.endsWith(".webp")) {
    return (
      <StaticPicture
        name={post.cover.slice("/images/".length, -".webp".length)}
        src={post.cover}
        alt={coverAlt(post.cover, post.title)}
        width={1200}
        height={675}
        sizes={SIZES[variant]}
        className={imgClass}
        priority={priority}
      />
    );
  }
  if (post.cover) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={post.cover} alt={coverAlt(post.cover, post.title)} width={1200} height={675} className={imgClass} loading="lazy" decoding="async" />;
  }
  return (
    <div className={`${imgClass} blog-cover-placeholder`} aria-hidden="true">
      <Icon name={post.coverIcon} size={variant === "article" ? 48 : 34} />
    </div>
  );
}
