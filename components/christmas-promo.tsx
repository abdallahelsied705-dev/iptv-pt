"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PROMO, usePromo } from "@/lib/promo";

const NO_POPUP = ["/termos-e-condicoes", "/politica-de-privacidade", "/politica-de-reembolso", "/contacto"];
const POPUP_KEY = "xmas-popup-closed";
const BANNER_KEY = "xmas-banner-closed";

function useCountdown() {
  const [left, setLeft] = useState("");
  useEffect(() => {
    const tick = () => {
      const ms = Math.max(0, new Date(PROMO.endsAt).getTime() - Date.now());
      const d = Math.floor(ms / 864e5);
      const h = Math.floor((ms % 864e5) / 36e5);
      const m = Math.floor((ms % 36e5) / 6e4);
      setLeft(`${d}d ${String(h).padStart(2, "0")}h ${String(m).padStart(2, "0")}m`);
    };
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);
  return left;
}

const BULBS = ["#ef4444", "#fbbf24", "#22c55e", "#f8fafc", "#f97316"];

function Lights() {
  return (
    <div className="xmas-lights" aria-hidden="true">
      {Array.from({ length: 34 }, (_, i) => {
        const c = BULBS[i % BULBS.length];
        return (
          <span key={i} className="xmas-bulb" style={{ animationDelay: `${(i % 5) * 0.36}s`, marginTop: i % 2 ? 3 : 0 }}>
            <i style={{ background: c, boxShadow: `0 0 8px 2px ${c}aa` }} />
          </span>
        );
      })}
    </div>
  );
}

function Snow() {
  const flakes = Array.from({ length: 44 }, (_, i) => ({
    left: (i * 37) % 100,
    size: i % 6 === 0 ? 8 : 3 + ((i * 7) % 5),
    dur: 9 + ((i * 5) % 11),
    delay: -((i * 3) % 14),
    drift: ((i * 13) % 40) - 20,
  }));
  return (
    <div className="xmas-snow" aria-hidden="true">
      {flakes.map((f, i) => (
        <span
          key={i}
          className="xmas-flake"
          style={{
            opacity: i % 6 === 0 ? 0.35 : 0.9,
            filter: i % 6 === 0 ? "blur(1.5px)" : undefined,
            left: `${f.left}%`,
            width: f.size,
            height: f.size,
            animationDuration: `${f.dur}s`,
            animationDelay: `${f.delay}s`,
            ["--drift" as string]: `${f.drift}px`,
          }}
        />
      ))}
    </div>
  );
}

export function ChristmasPromo() {
  const active = usePromo();
  const pathname = usePathname();
  const left = useCountdown();
  const [closed, setClosed] = useState(false);
  const storedClosed = useSyncExternalStore(() => () => {}, () => !!sessionStorage.getItem(BANNER_KEY), () => false);
  const banner = !closed && !storedClosed;
  const [popup, setPopup] = useState(false);

  useEffect(() => {
    if (!active) {
      delete document.documentElement.dataset.xmas;
      return;
    }
    document.documentElement.dataset.xmas = "a";
  }, [active]);

  // Troca o ícone do separador só durante a oferta, redirecionando os links existentes
  // (o <head> que vem do servidor fica igual).
  useEffect(() => {
    if (!active) return;
    const links = Array.from(document.querySelectorAll<HTMLLinkElement>('link[rel~="icon"]'));
    const prev = links.map((l) => ({ l, href: l.getAttribute("href"), type: l.getAttribute("type"), sizes: l.getAttribute("sizes") }));
    links.forEach((l) => {
      l.setAttribute("href", "/favicon-xmas.svg?v=1");
      l.setAttribute("type", "image/svg+xml");
      l.removeAttribute("sizes");
    });
    return () => {
      prev.forEach(({ l, href, type, sizes }) => {
        if (href) l.setAttribute("href", href);
        if (type) l.setAttribute("type", type);
        if (sizes) l.setAttribute("sizes", sizes);
      });
    };
  }, [active]);

  // Empurra o header e a página para baixo da altura do banner.
  useEffect(() => {
    document.documentElement.style.setProperty("--promo-h", active && banner ? "40px" : "0px");
    return () => document.documentElement.style.setProperty("--promo-h", "0px");
  }, [active, banner]);

  useEffect(() => {
    if (!active || NO_POPUP.some((p) => pathname.startsWith(p))) return;
    const closedAt = Number(localStorage.getItem(POPUP_KEY) || 0);
    if (Date.now() - closedAt < 864e5) return;
    const t = setTimeout(() => setPopup(true), 9000);
    return () => clearTimeout(t);
  }, [active, pathname]);

  function closePopup() {
    localStorage.setItem(POPUP_KEY, String(Date.now()));
    setPopup(false);
  }

  useEffect(() => {
    if (!popup) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closePopup();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [popup]);

  if (!active) return null;

  return (
    <>
      <Snow />

      {banner && (
        <div className="xmas-banner" role="region" aria-label="Oferta de Natal">
          <span className="xmas-sweep" aria-hidden="true" />
          <Lights />
          <span aria-hidden="true" className="xmas-gift">🎄</span>
          <span className="xmas-banner-text">
            Oferta de Natal: <b>12 meses + 3 grátis</b>
            <span className="xmas-hide-sm"> · 6 meses + 1 grátis</span>
          </span>
          <span className="xmas-count xmas-hide-md">⏳ {left}</span>
          <Link href="/#planos" className="xmas-banner-btn">Ver</Link>
          <button
            type="button"
            className="xmas-close"
            aria-label="Fechar banner"
            onClick={() => {
              sessionStorage.setItem(BANNER_KEY, "1");
              setClosed(true);
            }}
          >
            ✕
          </button>
        </div>
      )}

      {popup && (
        <div className="xmas-overlay" onClick={closePopup} role="dialog" aria-modal="true" aria-label="Oferta de Natal">
          <div className="xmas-popup" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="xmas-close xmas-popup-close" onClick={closePopup} aria-label="Fechar">✕</button>
            {[0, 1, 2, 3].map((i) => (
              <span key={i} aria-hidden="true" className={`xmas-spark xmas-spark-${i}`} style={{ animationDelay: `${i * 0.5}s` }}>✦</span>
            ))}
            <div className="xmas-santa" aria-hidden="true">🎅</div>
            <p className="xmas-pop-eyebrow">Oferta de Natal</p>
            <h2>12 meses <span>+ 3 grátis</span></h2>
            <p className="xmas-pop-sub">15 meses por <b>€71</b>: só €4,73 por mês.</p>
            <div className="xmas-box">ou <b>6 meses + 1 grátis</b> por €49</div>
            <p className="xmas-pop-end">Oferta até {PROMO.endsLabel} · Faltam: <span>{left}</span></p>
            <Link href="/#planos" onClick={closePopup} className="xmas-cta">Aproveitar oferta →</Link>
            <button type="button" className="xmas-no" onClick={closePopup}>Não, obrigado</button>
          </div>
        </div>
      )}
    </>
  );
}
