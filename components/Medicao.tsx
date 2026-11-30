"use client";

import { Analytics } from "@vercel/analytics/next";
import { useEffect } from "react";
import { capturarOrigem, urlComOrigem } from "@/lib/analytics";

// B14: Vercel Web Analytics (script próprio do domínio, carregado depois da
// página ficar interativa) + captura do parâmetro ?origem=.
export function Medicao() {
  useEffect(() => {
    capturarOrigem();
  }, []);
  // Fora da Vercel (GitHub Pages) o script /_vercel/insights não existe.
  if (process.env.NEXT_PUBLIC_BASE_PATH !== undefined) return null;
  return (
    <Analytics
      beforeSend={(evento) => (evento.type === "pageview" ? { ...evento, url: urlComOrigem(evento.url) } : evento)}
    />
  );
}
