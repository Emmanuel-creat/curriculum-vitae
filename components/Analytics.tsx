"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { GOATCOUNTER_CODE } from "@/lib/analytics";

declare global {
  interface Window {
    goatcounter?: { count?: (o: { path: string }) => void; no_onload?: boolean };
  }
}

const SRC = "https://gc.zgo.at/count.js";

// Compte une page vue à chaque changement de route (navigation côté client incluse).
export default function Analytics() {
  const pathname = usePathname();

  useEffect(() => {
    if (!GOATCOUNTER_CODE || typeof window === "undefined") return;
    if (location.hostname === "localhost" || location.hostname === "127.0.0.1") return;

    const path = pathname + location.search;
    const send = () => window.goatcounter?.count?.({ path });

    if (window.goatcounter?.count) {
      send();
      return;
    }
    window.goatcounter = { ...(window.goatcounter || {}), no_onload: true };
    let s = document.querySelector<HTMLScriptElement>(`script[src="${SRC}"]`);
    if (!s) {
      s = document.createElement("script");
      s.async = true;
      s.src = SRC;
      s.dataset.goatcounter = `https://${GOATCOUNTER_CODE}.goatcounter.com/count`;
      document.body.appendChild(s);
    }
    s.addEventListener("load", send, { once: true });
  }, [pathname]);

  return null;
}
