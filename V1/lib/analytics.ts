// B14: eventos de uso, com Vercel Web Analytics (sem cookies, sem dados
// pessoais). Toda propriedade leva a "origem" da visita (RF-13).
import { track } from "@vercel/analytics";

export type Evento =
  | "ver_cardapio"
  | "pedir_whatsapp"
  | "tracar_rota"
  | "clique_instagram"
  | "busca"
  | "filtro_categoria";

export const ORIGENS = ["qr", "instagram", "whatsapp", "maps", "app"] as const;
const CHAVE = "feira-origem";

/** Lê ?origem= da URL e guarda na sessão, para os eventos seguintes. */
export function capturarOrigem(): string {
  if (typeof window === "undefined") return "direto";
  const daUrl = new URLSearchParams(window.location.search).get("origem");
  try {
    if (daUrl && (ORIGENS as readonly string[]).includes(daUrl)) {
      sessionStorage.setItem(CHAVE, daUrl);
      return daUrl;
    }
    return sessionStorage.getItem(CHAVE) ?? "direto";
  } catch {
    return daUrl ?? "direto";
  }
}

export function rastrear(evento: Evento, props: Record<string, string | number> = {}) {
  try {
    track(evento, { ...props, origem: capturarOrigem() });
  } catch {
    // analytics nunca pode quebrar o site
  }
}

/**
 * O painel gratuito da Vercel mostra só o caminho da página (sem ?query).
 * Para o acesso por QR aparecer no painel (RF-14), a visualização com
 * ?origem= é registrada como /_origem/<origem><caminho>, por exemplo
 * "/?origem=qr" -> "/_origem/qr/" e
 * "/feirantes?perfil=banca-3&origem=qr" -> "/_origem/qr/feirantes/banca-3".
 */
export function urlComOrigem(url: string): string {
  const u = new URL(url);
  const origem = u.searchParams.get("origem");
  if (!origem || !(ORIGENS as readonly string[]).includes(origem)) return url;
  const perfil = u.searchParams.get("perfil");
  const caminho = perfil && u.pathname === "/feirantes" ? `/feirantes/${perfil}` : u.pathname;
  return `${u.origin}/_origem/${origem}${caminho}`;
}
