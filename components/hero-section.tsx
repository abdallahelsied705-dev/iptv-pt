import Link from "next/link";
import { StaticPicture } from "@/components/static-picture";
import { HeroXmas } from "@/components/hero-xmas";

export function HeroSection() {
  return (
    <section className="hero">
      <div className="shell hero-grid">
        <div className="reveal is-visible">
          <p className="eyebrow">IPTV PORTUGAL · ESTÁVEL E TRANSPARENTE</p>
          <h1>IPTV Portugal: todos os canais, sem cortes e sem fidelização.</h1>
          <p className="lead">
            Mais de 25.000 canais ao vivo, filmes e séries em Full HD/4K, com suporte
            real em português e preços claros — sem contratos de 24 meses.
          </p>
          <div className="actions">
            <Link className="button primary" href="#planos">Ver planos <span>→</span></Link>
            <Link className="button secondary" href="#canais">Ver canais incluídos</Link>
          </div>
          <ul className="trust-list" aria-label="Vantagens principais">
            <li>Sem fidelização</li><li>+25.000 canais</li><li>Suporte em português</li>
          </ul>
        </div>

        <div className="visual" aria-label="IPTV Portugal em streaming em vários dispositivos">
          <StaticPicture
            name="iptv-portugal-smart-tv"
            alt="IPTV Portugal numa Smart TV: futebol, Fórmula 1 e outros canais desportivos em direto"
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
