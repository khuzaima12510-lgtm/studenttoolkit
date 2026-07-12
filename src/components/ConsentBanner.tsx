"use client";

import { useEffect, useState } from "react";
import { ShieldCheck } from "lucide-react";

const CONSENT_KEY = "studenttoolkit:consent";

export type ConsentValue = "accepted" | "essential-only";

export function getStoredConsent(): ConsentValue | null {
  if (typeof window === "undefined") return null;
  return (localStorage.getItem(CONSENT_KEY) as ConsentValue | null) || null;
}

/**
 * Lightweight cookie-consent banner. Not a full CMP (no per-vendor granularity),
 * but blocks personalized ads/analytics scripts until a choice is made — good
 * enough for GDPR "prior consent" basics. Swap for a certified CMP (e.g.
 * Cookiebot, Google Funding Choices) before scaling EU/UK traffic — see roadmap §3.4.
 */
export default function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!getStoredConsent()) {
      setVisible(true);
    }
  }, []);

  const choose = (value: ConsentValue) => {
    localStorage.setItem(CONSENT_KEY, value);
    setVisible(false);
    // Reload so consent-gated scripts (GA4/AdSense) in layout.tsx can init correctly.
    window.location.reload();
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      className="fixed bottom-0 inset-x-0 z-100 bg-accent-dark text-mint px-4 py-4 sm:px-6"
    >
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex items-start gap-3 flex-1">
          <ShieldCheck className="h-5 w-5 text-accent shrink-0 mt-0.5" />
          <p className="text-sm text-mint/90 leading-relaxed">
            We use cookies for anonymous analytics and to show ads that keep these tools free. Your
            uploaded files and personal data are never stored — see our{" "}
            <a href="/privacy" className="underline hover:text-white">
              Privacy Policy
            </a>
            .
          </p>
        </div>
        <div className="flex gap-2 shrink-0 w-full sm:w-auto">
          <button
            onClick={() => choose("essential-only")}
            className="flex-1 sm:flex-none px-4 py-2 rounded-full text-sm font-medium border border-white/20 text-mint hover:bg-white/10 transition-colors"
          >
            Essential only
          </button>
          <button
            onClick={() => choose("accepted")}
            className="flex-1 sm:flex-none px-4 py-2 rounded-full text-sm font-semibold bg-accent text-accent-dark hover:opacity-90 transition-opacity"
          >
            Accept all
          </button>
        </div>
      </div>
    </div>
  );
}
