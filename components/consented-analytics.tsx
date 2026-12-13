"use client";

import { useEffect, useState } from "react";
import { Analytics } from "@vercel/analytics/next";
import { CONSENT_KEY, CONSENT_EVENT } from "@/components/cookie-banner";

/** Vercel Analytics only after the visitor accepts cookies, as the privacy policy says. */
export function ConsentedAnalytics() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (window.localStorage.getItem(CONSENT_KEY) === "accepted") setEnabled(true);
    function onConsentChange(e: Event) {
      setEnabled((e as CustomEvent<string>).detail === "accepted");
    }
    window.addEventListener(CONSENT_EVENT, onConsentChange);
    return () => window.removeEventListener(CONSENT_EVENT, onConsentChange);
  }, []);

  return enabled ? <Analytics /> : null;
}
