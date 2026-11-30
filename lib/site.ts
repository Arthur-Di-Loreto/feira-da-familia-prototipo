// URL pública do protótipo. Na Vercel, VERCEL_PROJECT_PRODUCTION_URL é
// preenchida automaticamente; NEXT_PUBLIC_SITE_URL permite forçar outra.
function urlBase(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3000";
}

export const SITE_URL = urlBase();

export const DESCRICAO_SITE =
  "Feira comunitária do bairro Cohab Cristo Rei, em Várzea Grande (MT). Toda sexta-feira, das 18h às 23h: comida caseira, bebidas, doces, artesanato e brinquedos para as crianças. Veja os feirantes, os cardápios com preços e como chegar.";
