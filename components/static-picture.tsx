/**
 * Imagem com URLs fixos em /images (sem /_next/image?…&dpl=…), para o Google
 * associar sempre o mesmo ficheiro à página. Os ficheiros são gerados antes,
 * em AVIF + WebP, com o nome `${name}-${largura}.{avif,webp}`.
 * Com `src`, esse ficheiro (o original de 1200px, já no sitemap e no og:image)
 * substitui o `${name}-1200.webp`, para a página e o sitemap usarem o mesmo URL.
 */
const WIDTHS = [640, 828, 1080, 1200];

export function StaticPicture({
  name,
  alt,
  width,
  height,
  sizes,
  className,
  priority = false,
  src,
}: {
  name: string;
  src?: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  className?: string;
  priority?: boolean;
}) {
  const url = (w: number, ext: string) =>
    src && ext === "webp" && w === 1200 ? src : `/images/${name}-${w}.${ext}`;
  const set = (ext: string) => WIDTHS.map((w) => `${url(w, ext)} ${w}w`).join(", ");
  return (
    <picture style={{ display: "contents" }}>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={url(1200, "webp")}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        className={className}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding={priority ? "sync" : "async"}
      />
    </picture>
  );
}
