"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { rastrear, type Evento } from "@/lib/analytics";

type Props = ComponentProps<"a"> & {
  href: string;
  evento: Evento;
  dados?: Record<string, string | number>;
  /** Usa next/link (navegação interna). */
  interno?: boolean;
};

/** Link que registra um evento de analytics ao ser clicado. */
export function LinkRastreado({ evento, dados, interno, onClick, href, ...resto }: Props) {
  const aoClicar: Props["onClick"] = (e) => {
    rastrear(evento, dados);
    onClick?.(e);
  };
  if (interno) return <Link href={href} onClick={aoClicar} {...resto} />;
  return <a href={href} onClick={aoClicar} {...resto} />;
}
