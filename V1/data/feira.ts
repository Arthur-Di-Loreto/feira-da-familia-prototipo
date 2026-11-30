// Dados gerais da feira, num único lugar (B03).
// Valores copiados do site oficial em 29/11/2026. O site oficial NÃO informa
// rua nem número: enquanto a coordenação não confirmar, o endereço fica só no
// nível do bairro (ver "Limitações" no README).
import dados from "./feirantes.json";

const f = dados.feira;

export const feira = {
  nome: f.nome,
  bairro: f.bairro,
  cidade: f.cidade,
  uf: f.uf,
  /** Linha 1 do endereço, como o site oficial mostra. */
  enderecoLinha1: `Bairro ${f.bairro}`,
  /** Linha 2 do endereço, como o site oficial mostra. */
  enderecoLinha2: `${f.cidade} — Mato Grosso`,
  /** Rua e número: pendente de confirmação pela coordenação. */
  rua: null as string | null,
  numero: null as string | null,
  diaSemana: "Sexta-feira",
  horario: "Das 18h às 23h",
  horarioCurto: "das 18h às 23h",
  abre: "18:00",
  fecha: "23:00",
  whatsapp: f.whatsapp_organizacao,
  whatsappUrl: f.whatsapp_url,
  whatsappUrlComTexto: f.whatsapp_url_com_texto,
  instagram: f.instagram,
  instagramUrl: f.instagram_url,
  registro: f.registro,
  lideranca: f.lideranca,
  coordenadora: f.coordenadora_2026,
};

/** Texto usado na busca do Google Maps (o mesmo do site oficial). */
export const consultaMapa = [
  feira.rua && feira.numero ? `${feira.rua}, ${feira.numero}` : null,
  feira.enderecoLinha1,
  feira.enderecoLinha2,
]
  .filter(Boolean)
  .join(", ");

export const mapsBuscaUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  consultaMapa,
)}`;
export const mapsRotaUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  consultaMapa,
)}`;
export const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
  consultaMapa,
)}&output=embed`;

export const whatsappParticipar = `https://wa.me/${feira.whatsapp}?text=${encodeURIComponent(
  "Olá! Tenho interesse em participar da Feira da Família como feirante.",
)}`;
