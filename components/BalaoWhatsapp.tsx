"use client";

import { useEffect, useState } from "react";

// P8: balão "Fale com a gente!" ao lado do botão do WhatsApp, só na primeira
// visita. Fica sobre a página (position: fixed): não empurra o layout.
const CHAVE = "feira-balao-whatsapp";

export function BalaoWhatsapp() {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(CHAVE)) return;
      localStorage.setItem(CHAVE, "1");
    } catch {
      return;
    }
    const abrir = setTimeout(() => setVisivel(true), 2500);
    const fechar = setTimeout(() => setVisivel(false), 9500);
    return () => {
      clearTimeout(abrir);
      clearTimeout(fechar);
    };
  }, []);

  if (!visivel) return null;
  return (
    <p className="balao-whatsapp" role="status">
      Fale com a gente!
    </p>
  );
}
