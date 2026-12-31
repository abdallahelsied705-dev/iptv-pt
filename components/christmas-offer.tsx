"use client";

import Image from "next/image";
import { PROMO } from "@/lib/promo-config";
import { pricingPlans, whatsappUrl } from "@/lib/site-data";
import { gaEvent } from "@/lib/gtag";

// Cartaz da Oferta de Natal. Só camada comercial: sem <h1>-<h6>, sem schema e com
// data-nosnippet. Na página fica escondido por CSS e só aparece com html[data-xmas="a"]
// (definido no <head> antes da primeira pintura), por isso não há salto de layout
// e desaparece sozinho quando a oferta termina.

const toNumber = (v: string) => Number(v.replace(",", "."));
const eur = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(2).replace(".", ","));

function offer(months: 6 | 12) {
  const plan = pricingPlans.find((p) => Number.parseInt(p.durationLabel, 10) === months)!;
  const price = Math.round(toNumber(plan.devicePrices[1]) * (PROMO.priceMultiplier[months] ?? 1));
  const bonus = PROMO.bonus[months] ?? 0;
  const total = months + bonus;
  return { plan, price, bonus, total, perMonth: eur(Math.round((price / total) * 100) / 100) };
}

const Ic = {
  tv: <path d="M3 6h18v11H3zM8 21h8M12 17v4M10 9.5v4l3.5-2z" />,
  film: <path d="M4 8h16v12H4zM4 8l3-4h3L7 8M10 8l3-4h3l-3 4M16 8l3-4M10.5 11.5v5l4-2.5z" />,
  hd: <><path d="M3 6h18v12H3z" /><path d="M7 10v4M7 12h3M10 10v4M13 10v4h2a2 2 0 0 0 0-4z" /></>,
  devices: <path d="M2 5h14v9H2zM6 18h6M9 14v4M17 9h5v11h-5zM19.5 17.5h0" />,
  support: <path d="M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v5H4zM17 14h3v5h-3zM20 19a3 3 0 0 1-3 3h-3" />,
  shield: <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-5" />,
  nolock: <path d="M6 11h12v10H6zM9 11V7a3 3 0 0 1 6 0M12 15v2" />,
  refund: <path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3M18 3v4h-4M6 21v-4h4" />,
  cart: <path d="M3 4h2l2.5 11h11l2-8H6.5M9 20h0M17 20h0" />,
};

function Svg({ d, size = 30 }: { d: React.ReactNode; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {d}
    </svg>
  );
}

function Hat() {
  return (
    <svg className="xo-hat" viewBox="0 0 120 100" aria-hidden="true">
      <path d="M14 82 C 18 34 58 6 104 22 C 88 30 84 52 92 82 Z" fill="#dc2626" />
      <path d="M14 82 C 18 44 50 22 84 28 C 66 38 50 56 48 82 Z" fill="#ef4444" opacity=".55" />
      <rect x="6" y="74" width="100" height="20" rx="10" fill="#fff" />
      <circle cx="106" cy="22" r="13" fill="#fff" />
    </svg>
  );
}

function Holly({ flip = false }: { flip?: boolean }) {
  return (
    <svg className={`xo-holly${flip ? " xo-holly-flip" : ""}`} viewBox="0 0 64 40" aria-hidden="true">
      <path d="M32 22 C 22 6 8 10 2 4 C 6 14 2 20 8 24 C 4 30 10 34 14 30 C 18 36 26 32 32 22Z" fill="#15803d" />
      <path d="M32 22 C 42 6 56 10 62 4 C 58 14 62 20 56 24 C 60 30 54 34 50 30 C 46 36 38 32 32 22Z" fill="#166534" />
      <circle cx="28" cy="26" r="4.5" fill="#dc2626" /><circle cx="36" cy="26" r="4.5" fill="#b91c1c" /><circle cx="32" cy="31" r="4.5" fill="#ef4444" />
    </svg>
  );
}

export function ChristmasOffer({ variant = "section", onPick }: { variant?: "section" | "popup"; onPick?: () => void }) {
  const year = offer(12);
  const half = offer(6);

  const pick = (o: ReturnType<typeof offer>) => {
    gaEvent("plan_whatsapp_click", { plan: `Natal ${o.plan.name}`, devices: 1, price_total: String(o.price) });
    onPick?.();
  };
  const href = (o: ReturnType<typeof offer>) =>
    whatsappUrl(
      `Olá! 👋 Quero a Oferta de Natal: plano ${o.plan.name} (${o.plan.durationLabel}) + ${o.bonus} ${o.bonus > 1 ? "meses grátis" : "mês grátis"} ` +
        `(${o.total} meses no total) por €${o.price}, para 1 dispositivo.\n\nGostaria de receber o link de pagamento.`,
    );

  const cards = [
    { o: year, tone: "red", badge: "Melhor valor" },
    { o: half, tone: "green", badge: "" },
  ] as const;

  return (
    <div className={`xo xo-${variant}`} data-nosnippet="">
      <span className="xo-orb xo-orb-l" aria-hidden="true" />
      <span className="xo-orb xo-orb-r" aria-hidden="true" />
      <span className="xo-orb xo-orb-s" aria-hidden="true" />

      <div className="xo-brand">
        <Image src="/images/logo-icon.png" alt="" width={34} height={34} />
        <span>IPTV PT<small>TV em direto · Filmes · Séries</small></span>
      </div>

      <div className="xo-title" aria-hidden="true">
        <Hat />
        <span className="xo-natal">NATAL</span>
      </div>
      <p className="xo-script">Oferta Especial!</p>
      <p className="xo-sr">Oferta de Natal IPTV PT</p>

      <div className="xo-ribbon-row">
        <Holly />
        <span className="xo-ribbon">{PROMO.endsLabel ? `Só até ${PROMO.endsLabel}!` : "Por tempo limitado!"}</span>
        <Holly flip />
      </div>
      <p className="xo-premium"><span>★</span> Entretenimento premium <span>★</span></p>

      <div className="xo-cards">
        {cards.map(({ o, tone, badge }) => (
          <a key={o.plan.id} className={`xo-card xo-${tone}`} href={href(o)} target="_blank" rel="noopener noreferrer" onClick={() => pick(o)}>
            {badge ? <span className="xo-badge">{badge}</span> : null}
            <span className="xo-months">{o.plan.durationLabel}</span>
            <span className="xo-bonus">+ {o.bonus} {o.bonus > 1 ? "meses" : "mês"}</span>
            <span className="xo-free">★ Grátis ★</span>
            <span className="xo-price"><b>{o.price}</b><i>€</i></span>
            <span className="xo-per">{o.total} meses · ≈ €{o.perMonth}/mês</span>
            <span className="xo-go">Quero esta oferta →</span>
          </a>
        ))}
      </div>

      {variant === "section" && (
        <ul className="xo-feats">
          <li><Svg d={Ic.tv} /><b>TV em direto</b><small>+25.000 canais</small></li>
          <li><Svg d={Ic.film} /><b>Filmes e séries</b><small>+120.000 títulos</small></li>
          <li><Svg d={Ic.hd} /><b>HD · FHD · 4K</b><small>Melhor qualidade</small></li>
          <li><Svg d={Ic.devices} /><b>Todos os aparelhos</b><small>Smart TV, telemóvel, PC, MAG, Fire Stick</small></li>
          <li><Svg d={Ic.support} /><b>Suporte 24/7</b><small>Em português</small></li>
        </ul>
      )}

      <ul className="xo-trust">
        <li><Svg d={Ic.shield} size={24} /><span><b>Estável e fiável</b><small>Servidores rápidos</small></span></li>
        <li><Svg d={Ic.nolock} size={24} /><span><b>Sem fidelização</b><small>Sem contrato</small></span></li>
        <li><Svg d={Ic.refund} size={24} /><span><b>Reembolso total</b><small>Primeiros 7 dias</small></span></li>
      </ul>

      <a className="xo-cta" href="/#planos" onClick={() => onPick?.()}>
        <Svg d={Ic.cart} size={24} />
        <span><b>Subscrever agora</b><small>Ver todos os planos</small></span>
      </a>
    </div>
  );
}
