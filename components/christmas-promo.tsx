"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PROMO, usePromo } from "@/lib/promo";
import { ChristmasOffer } from "@/components/christmas-offer";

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
  const flakes = Array.from({ length: 28 }, (_, i) => ({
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
  const [mini, setMini] = useState(false);
  const isArticle = pathname.startsWith("/blog");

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

  // Menos ressalto e sem "interstitial intrusivo" (regra do Google para quem chega da pesquisa):
  // - artigos e telemóvel: nunca abre o popup sozinho; só um cartão pequeno no fundo
  //   depois de o leitor passar 60% da página (não tapa o texto e fecha-se com um toque);
  // - computador fora do blog: popup só quando o rato sai da janela (intenção de saída), após 10 s.
  // No máximo uma vez a cada 24 h (fechar o cartão ou o popup conta).
  useEffect(() => {
    if (!active || NO_POPUP.some((p) => pathname.startsWith(p))) return;
    const closedAt = Number(localStorage.getItem(POPUP_KEY) || 0);
    if (Date.now() - closedAt < 864e5) return;
    const touch = window.matchMedia("(max-width: 768px), (pointer: coarse)").matches;

    if (isArticle || touch) {
      const onScroll = () => {
        const doc = document.documentElement;
        // Espera que o aviso de cookies seja respondido, para não ficarem dois cartões empilhados.
        if (document.querySelector(".cookie-banner")) return;
        if (window.scrollY + window.innerHeight >= doc.scrollHeight * 0.6) {
          setMini(true);
          window.removeEventListener("scroll", onScroll);
        }
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    }

    const start = Date.now();
    const onOut = (e: MouseEvent) => {
      if (e.relatedTarget || e.clientY > 0 || Date.now() - start < 10000) return;
      setPopup(true);
      document.removeEventListener("mouseout", onOut);
    };
    document.addEventListener("mouseout", onOut);
    return () => document.removeEventListener("mouseout", onOut);
  }, [active, pathname, isArticle]);

  function closePopup() {
    localStorage.setItem(POPUP_KEY, String(Date.now()));
    setPopup(false);
    setMini(false);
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
      {/* Sem neve por cima do texto dos artigos: leitura mais limpa. */}
      {!isArticle && <Snow />}

      {banner && (
        <div className="xmas-banner" role="region" aria-label="Oferta de Natal">
          <span className="xmas-sweep" aria-hidden="true" />
          <Lights />
          <span aria-hidden="true" className="xmas-gift">🎄</span>
          <span className="xmas-banner-text">
            Oferta de Natal: <b>12 meses + 3 grátis</b>
            <span className="xmas-hide-sm"> · 6 meses + 1 grátis</span>
          </span>
          {PROMO.endsLabel && <span className="xmas-count xmas-hide-md">⏳ {left}</span>}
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

      {mini && !popup && (
        <div className="xmas-mini" role="complementary" aria-label="Oferta de Natal" data-nosnippet="">
          <span aria-hidden="true" className="xmas-mini-icon">🎁</span>
          <span className="xmas-mini-text">
            <b>Oferta de Natal</b>
            <span>12 meses + 3 grátis{PROMO.endsLabel && <span className="xmas-hide-sm"> · só até {PROMO.endsLabel}</span>}</span>
          </span>
          <button type="button" className="xmas-mini-btn" onClick={() => { setMini(false); setPopup(true); }}>
            Ver oferta
          </button>
          <button type="button" className="xmas-mini-close" onClick={closePopup} aria-label="Fechar">✕</button>
        </div>
      )}

      {popup && (
        <div className="xmas-overlay" onClick={closePopup} role="dialog" aria-modal="true" aria-label="Oferta de Natal">
          <div className="xmas-popup-poster" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="xmas-close xmas-popup-close" onClick={closePopup} aria-label="Fechar">✕</button>
            <ChristmasOffer variant="popup" onPick={closePopup} />
          </div>
          <button type="button" className="xmas-no" onClick={closePopup} style={{ position: "absolute", bottom: 14, left: 0, right: 0, color: "#e5e7eb" }}>
            Não, obrigado{PROMO.endsLabel ? ` · Faltam ${left}` : ""}
          </button>
        </div>
      )}
    </>
  );
}
