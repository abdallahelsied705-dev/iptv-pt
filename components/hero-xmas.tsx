"use client";

import { usePromo } from "@/lib/promo";

const BULBS = ["#ef4444", "#fbbf24", "#22c55e", "#f8fafc", "#f97316"];
const SPARKS = [
  { l: "46%", t: "16%" }, { l: "70%", t: "52%" }, { l: "22%", t: "46%" },
  { l: "58%", t: "76%" }, { l: "86%", t: "30%" }, { l: "12%", t: "20%" },
];

/** Camada de Natal por cima da imagem do hero. Só existe no cliente e durante a oferta; a imagem não muda. */
export function HeroXmas() {
  const active = usePromo();
  if (!active) return null;
  return (
    <div className="xmas-hero" aria-hidden="true">
      {/* fio de luzes ao longo do topo da imagem */}
      <svg className="xmas-hero-wire" viewBox="0 0 100 14" preserveAspectRatio="none">
        <path d="M0 2 Q 25 14 50 4 T 100 3" fill="none" stroke="rgba(0,0,0,.55)" strokeWidth=".5" vectorEffect="non-scaling-stroke" />
      </svg>
      {Array.from({ length: 15 }, (_, i) => {
        const x = (i / 14) * 100;
        const y = 2 + Math.sin((i / 14) * Math.PI * 2.1) * 3.4 + 3;
        const c = BULBS[i % BULBS.length];
        return (
          <span
            key={i}
            className="xmas-hero-bulb"
            style={{ left: `${x}%`, top: `${y}%`, background: c, boxShadow: `0 0 10px 3px ${c}99`, animationDelay: `${(i % 5) * 0.35}s` }}
          />
        );
      })}

      {/* gorro de Pai Natal no canto da TV */}
      <svg className="xmas-hat" viewBox="0 0 120 100">
        <path d="M14 82 C 18 34 58 6 104 22 C 88 30 84 52 92 82 Z" fill="#dc2626" />
        <path d="M14 82 C 18 44 50 22 84 28 C 66 38 50 56 48 82 Z" fill="#ef4444" opacity=".55" />
        <rect x="6" y="74" width="100" height="20" rx="10" fill="#fff" />
        <g className="xmas-pom"><circle cx="106" cy="22" r="13" fill="#fff" /></g>
      </svg>

      {/* etiqueta de oferta pendurada */}
      <div className="xmas-hero-tag">
        <span className="xmas-hero-string" />
        <b>🎁 +3 meses grátis</b>
        <small>Oferta de Natal</small>
      </div>

      {/* bolas de Natal a baloiçar */}
      {[{ l: "30%", c: "#dc2626" }, { l: "62%", c: "#fbbf24" }].map((o, i) => (
        <span key={i} className="xmas-orn" style={{ left: o.l, animationDelay: `${i * 0.8}s` }}>
          <i />
          <em style={{ background: `radial-gradient(circle at 32% 30%, #fff8 0 10%, ${o.c} 40%, #00000055 130%)` }} />
        </span>
      ))}

      {SPARKS.map((s, i) => (
        <span key={i} className="xmas-hero-spark" style={{ left: s.l, top: s.t, animationDelay: `${i * 0.45}s` }}>✦</span>
      ))}
    </div>
  );
}
