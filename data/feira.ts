// Fonte única dos dados gerais da feira (B03): nome, endereço, horário e
// contatos da organização. Todas as telas, o JSON-LD e os metadados leem daqui;
// não digite esses valores direto nos componentes.
// O site oficial NÃO informa rua nem número: enquanto a coordenação não
// confirmar, o endereço fica só no nível do bairro (ver "Limitações" no README).

const nome = "Feira da Família";
const bairro = "Cohab Cristo Rei";
const cidade = "Várzea Grande";
const estado = "MT";
const estadoNome = "Mato Grosso";
const diaSemana = "Sexta-feira";
const horaAbre = 18;
const horaFecha = 23;
const horarioCurto = `das ${horaAbre}h às ${horaFecha}h`;
const whatsapp = "5565992811693";
const instagram = "@feira_coabcristorei";

export const feira = {
  nome,
  bairro,
  cidade,
  estado,
  estadoNome,
  /** Linha 1 do endereço, como o site oficial mostra. */
  enderecoLinha1: `Bairro ${bairro}`,
  /** Linha 2 do endereço, como o site oficial mostra. */
  enderecoLinha2: `${cidade} — ${estadoNome}`,
  /** Endereço exibido numa linha só. */
  endereco: `Bairro ${bairro}, ${cidade} — ${estadoNome}`,
  /** Rua e número: pendente de confirmação pela coordenação. */
  rua: null as string | null,
  numero: null as string | null,
  diaSemana,
  horaAbre,
  horaFecha,
  /** "Sexta-feira, das 18h às 23h" */
  horarioCompleto: `${diaSemana}, ${horarioCurto}`,
  /** "Das 18h às 23h" */
  horario: horarioCurto.charAt(0).toUpperCase() + horarioCurto.slice(1),
  /** "das 18h às 23h" */
  horarioCurto,
  abre: `${horaAbre}:00`,
  fecha: `${horaFecha}:00`,
  /** Número para o wa.me (55 + DDD + número). */
  whatsapp,
  whatsappExibido: "(65) 99281-1693",
  whatsappUrl: `https://wa.me/${whatsapp}`,
  whatsappUrlComTexto: `https://wa.me/${whatsapp}?text=${encodeURIComponent(`Olá! Vim pelo site da ${nome}.`)}`,
  instagram,
  instagramUrl: `https://instagram.com/${instagram.slice(1)}`,
  registro: "6 de dezembro de 2008",
  lideranca: "Dona Carmen",
  coordenadora: "Nádia",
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
  `Olá! Tenho interesse em participar da ${feira.nome} como feirante.`,
)}`;
