import Link from "next/link";
import type { ReactNode } from "react";
import { blogPosts, isPublished, type ContentBlock } from "@/lib/site-data";

const LINK_PATTERN = /\[([^\]]+)\]\(([^)]+)\)/g;

function renderWithLinks(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  LINK_PATTERN.lastIndex = 0;
  while ((match = LINK_PATTERN.exec(text)) !== null) {
    const [full, label, url] = match;
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const blogSlug = url.match(/^\/blog\/([a-z0-9-]+)/)?.[1];
    const target = blogSlug ? blogPosts.find((p) => p.slug === blogSlug) : undefined;
    if (target && !isPublished(target)) {
      // Artigo agendado: mostra só o texto até à data de publicação, para não criar links 404.
      parts.push(label);
    } else if (url.startsWith("/")) {
      parts.push(
        <Link key={key++} href={url}>
          {label}
        </Link>
      );
    } else {
      parts.push(
        <a key={key++} href={url} target="_blank" rel="nofollow noopener noreferrer">
          {label}
        </a>
      );
    }
    lastIndex = match.index + full.length;
  }
  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts;
}

/** Id estável para a âncora de um h2 (índice do artigo): sem links markdown, sem acentos. */
export function headingId(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function ArticleBlock({ block }: { block: ContentBlock }) {
  switch (block.type) {
    case "h2":
      return <h2 id={headingId(block.text)}>{renderWithLinks(block.text)}</h2>;
    case "h3":
      return <h3>{renderWithLinks(block.text)}</h3>;
    case "ul":
      return (
        <ul>
          {block.items.map((item, i) => (
            <li key={i}>{renderWithLinks(item)}</li>
          ))}
        </ul>
      );
    case "table":
      return (
        <div className="article-table-wrap">
          <table className="article-table">
            {block.caption && <caption>{block.caption}</caption>}
            <thead>
              <tr>
                {block.head.map((cell, i) => (
                  <th key={i} scope="col">{renderWithLinks(cell)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r}>
                  {row.map((cell, c) =>
                    c === 0 ? (
                      <th key={c} scope="row">{renderWithLinks(cell)}</th>
                    ) : (
                      <td key={c}>{renderWithLinks(cell)}</td>
                    )
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "p":
    default:
      return <p>{renderWithLinks(block.text)}</p>;
  }
}
