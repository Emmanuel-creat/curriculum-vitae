"use client";

import { useI18n } from "@/lib/i18n";

// Bandeau "Confidentiel" posé sur les visuels protégés (rendus CAO et plans floutés).
export default function ConfidentialBadge({ size = "sm", className = "" }: { size?: "sm" | "lg"; className?: string }) {
  const { lang } = useI18n();
  const big = size === "lg";
  return (
    <div className={`pointer-events-none absolute inset-0 flex items-center justify-center ${className}`}>
      <span
        className={`inline-flex items-center gap-2 border border-[#fb923c]/60 bg-ink-950/80 text-[#fdba74] font-mono uppercase tracking-[0.2em] backdrop-blur-sm ${
          big ? "px-4 py-2 text-sm" : "px-2.5 py-1 text-[10px]"
        }`}
      >
        <svg width={big ? 16 : 12} height={big ? 16 : 12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="4.5" y="10.5" width="15" height="10" rx="1.5" />
          <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
          <path d="M12 14.5v2.5" />
        </svg>
        {lang === "fr" ? "Confidentiel" : "Confidential"}
      </span>
    </div>
  );
}
