"use client";

import { useSyncExternalStore } from "react";
import { PROMO } from "./promo-config";

export { PROMO };

const subscribe = () => () => {};
const isActive = () => PROMO.enabled && Date.now() < new Date(PROMO.endsAt).getTime();

/** true só no cliente (o servidor devolve sempre false) e enquanto a oferta estiver ativa. */
export function usePromo() {
  return useSyncExternalStore(subscribe, isActive, () => false);
}
