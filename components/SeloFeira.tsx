"use client";

import { useEffect, useState } from "react";
import { feira } from "@/data/feira";

// P1: selo do banner que muda conforme o dia e a hora em Cuiabá.
// No servidor (e sem JavaScript) mostra o texto fixo; o texto do dia entra
// depois da página carregar. O selo tem altura fixa: trocar o texto não
// empurra o layout (CLS = 0).
type Estado = { texto: string; aberto: boolean };

const FIXO: Estado = { texto: `Toda sexta · ${feira.horarioCurto}`, aberto: false };
// Cuiabá é UTC−4 o ano todo (Mato Grosso não tem horário de verão).
const FUSO_CUIABA_MS = -4 * 60 * 60 * 1000;

function estadoAgora(): Estado {
  const cuiaba = new Date(Date.now() + FUSO_CUIABA_MS);
  const dia = cuiaba.getUTCDay();
  const hora = cuiaba.getUTCHours();

  if (dia === 5) {
    if (hora >= feira.horaAbre && hora < feira.horaFecha) {
      return { texto: `Aberto agora · até as ${feira.horaFecha}h`, aberto: true };
    }
    if (hora < feira.horaAbre) return { texto: `Hoje tem feira! ${feira.horario}`, aberto: false };
    return { texto: "Até a próxima sexta!", aberto: false };
  }
  const faltam = (5 - dia + 7) % 7;
  return { texto: faltam === 1 ? `Amanhã tem feira! ${feira.horario}` : `Faltam ${faltam} dias para sexta`, aberto: false };
}

export function SeloFeira() {
  const [estado, setEstado] = useState(FIXO);
  useEffect(() => {
    setEstado(estadoAgora());
    const id = setInterval(() => setEstado(estadoAgora()), 60_000);
    return () => clearInterval(id);
  }, []);
  return (
    <p className={`selo-feira${estado.aberto ? " selo-aberto" : ""}`}>
      <span className="selo-ponto" aria-hidden="true" />
      {estado.texto}
    </p>
  );
}
