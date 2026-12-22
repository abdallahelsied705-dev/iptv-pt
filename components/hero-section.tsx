import Link from "next/link";
import type { ReactNode } from "react";
import { StaticPicture } from "@/components/static-picture";
import { HeroXmas } from "@/components/hero-xmas";

type HeroProps = {
  eyebrow?: string;
  title?: ReactNode;
  lead?: ReactNode;
  primaryCta?: { href: string; label: string };
  secondaryCta?: { href: string; label: string };
  trust?: string[];
  image?: string;
  imageAlt?: string;
  visualLabel?: string;
};

// Os valores por defeito são exatamente os da homepage: não mudar sem querer mudar a home.
export function HeroSection({
  eyebrow = "IPTV PORTUGAL · ESTÁVEL E TRANSPARENTE",
  title = "IPTV Portugal: todos os canais, sem cortes e sem fidelização.",
  lead = (
    <>
      Mais de 25.000 canais ao vivo, filmes e séries em Full HD/4K, com suporte
      real em português e preços claros — sem contratos de 24 meses.
    </>
  ),
  primaryCta = { href: "#planos", label: "Ver planos" },
  secondaryCta = { href: "#canais", label: "Ver canais incluídos" },
  trust = ["Sem fidelização", "+25.000 canais", "Suporte em português"],
  image = "iptv-portugal-smart-tv",
  imageAlt = "IPTV Portugal numa Smart TV: futebol, Fórmula 1 e outros canais desportivos em direto",
  visualLabel = "IPTV Portugal em streaming em vários dispositivos",
}: HeroProps = {}) {
  return (
    <section className="hero">
      <div className="shell hero-grid">
        <div className="reveal is-visible">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="lead">{lead}</p>
          <div className="actions">
            <Link className="button primary" href={primaryCta.href}>{primaryCta.label} <span>→</span></Link>
            <Link className="button secondary" href={secondaryCta.href}>{secondaryCta.label}</Link>
          </div>
          <ul className="trust-list" aria-label="Vantagens principais">
            {trust.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>

        <div className="visual" aria-label={visualLabel}>
          <StaticPicture
            name={image}
            alt={imageAlt}
            width={1200}
            height={1050}
            priority
            className="hero-banner-img"
            sizes="(max-width: 800px) 100vw, 520px"
          />
          <HeroXmas />
          <div className="device-card card-one">📺 Smart TV</div>
          <div className="device-card card-two">📱 Mobile</div>
          <div className="device-card card-three">🎬 4K</div>
          <div className="device-card card-four">⚽ Ao vivo</div>
        </div>
      </div>
    </section>
  );
}
