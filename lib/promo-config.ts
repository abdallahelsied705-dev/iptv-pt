// Constantes simples (sem "use client") para o layout do servidor as poder importar.
// Oferta de Natal: só camada visual e comercial. Não toca em SEO (metadata, schema, sitemap)
// e tudo é desenhado depois do mount, por isso o HTML do servidor não muda.
export const PROMO = {
  enabled: true,
  // PAUSA (31/12/2026): o dono pediu para manter a oferta até ele decidir. Data longe só como
  // limite de segurança; sem endsLabel não se mostra data nem contagem decrescente.
  endsAt: "2027-12-31T23:59:59+00:00",
  endsLabel: "" as string,
  /** meses do plano -> meses grátis */
  bonus: { 6: 1, 12: 3 } as Record<number, number>,
  /** preço da oferta = preço normal × multiplicador (1 dispositivo: 6 meses 42 -> 49, 12 meses 62 -> 71) */
  /** corte de preço simples (sem meses grátis): 1 mês 15 -> 13 */
  discount: { 1: 13 / 15 } as Record<number, number>,
  priceMultiplier: { 6: 49 / 42, 12: 71 / 62 } as Record<number, number>,
};
