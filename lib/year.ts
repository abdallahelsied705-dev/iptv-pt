import { siteConfig } from "@/config/site";

/**
 * Ano atual em Portugal (Europe/Lisbon). As páginas que o usam revalidam a cada hora,
 * por isso a 1 de janeiro o ano muda sozinho, sem novo deploy.
 */
export function currentYear(): number {
  return Number(new Intl.DateTimeFormat("en", { timeZone: "Europe/Lisbon", year: "numeric" }).format(new Date()));
}

/** Título da homepage com o ano atual (siteConfig.title tem o ano em que foi escrito). */
export function homeTitle(): string {
  return siteConfig.title.replace(/\b20\d\d\b/, String(currentYear()));
}

/** Troca o ano escrito num texto pelo ano atual (só para textos que falam do "ano corrente"). */
export function withYear(text: string): string {
  return text.replace(/\b2026\b/g, String(currentYear()));
}
