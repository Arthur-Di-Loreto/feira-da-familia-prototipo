import type { NomeIcone } from "@/components/Icone";
import dados from "@/data/feirantes.json";

export type ItemCardapio = { item: string; preco: string };

export type Feirante = {
  slug: string;
  codigo: string;
  nome: string;
  nome_e_generico: boolean;
  responsavel: string | null;
  categoria: string;
  descricao: string;
  telefones: string[];
  foto_capa_no_site: boolean;
  cardapio: ItemCardapio[];
  completo: boolean;
};

export const feirantes = dados.feirantes as Feirante[];

export function getFeirante(slug: string): Feirante | undefined {
  return feirantes.find((f) => f.slug === slug);
}

/** Foto de capa (original em public/img/original, reduzida em public/img/otimizado), ou null. */
export function fotoDe(f: Feirante): string | null {
  return f.foto_capa_no_site ? `/img/otimizado/${f.slug}.webp` : null;
}

/** Nome genérico do tipo "Banca 7". */
export function temNomeGenerico(f: Feirante): boolean {
  return f.nome_e_generico || /^Banca \d+$/i.test(f.nome.trim());
}

/** Perfil completo: nome próprio + responsável + foto + cardápio. */
export function isCompleto(f: Feirante): boolean {
  return (
    !temNomeGenerico(f) &&
    !!f.responsavel &&
    f.responsavel.trim().toLowerCase() !== "a definir" &&
    f.foto_capa_no_site &&
    f.cardapio.length > 0
  );
}

/**
 * Falta o essencial para quem visita (nome próprio ou cardápio)? Essas
 * barracas levam o selo "Em breve" e vão para "Completando o cadastro".
 * Barracas com nome e cardápio, mas sem responsável informado, aparecem
 * normalmente (o responsável só não é mostrado).
 */
export function precisaCadastro(f: Feirante): boolean {
  return temNomeGenerico(f) || f.cardapio.length === 0;
}

/** Número para wa.me no mesmo formato do site oficial (55 + dígitos). */
export function whatsappNumero(f: Feirante): string | null {
  const tel = f.telefones[0];
  if (!tel) return null;
  return `55${tel.replace(/\D/g, "")}`;
}

export function whatsappLink(numero: string, texto: string): string {
  return `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
}

/** Mensagem pré-preenchida do botão "Chamar no WhatsApp" do perfil. */
export function mensagemPerfil(f: Feirante): string {
  const saudacao = f.responsavel ? `Olá, ${f.responsavel}!` : "Olá!";
  return `${saudacao} Vi a barraca ${f.nome} no site da Feira da Família.`;
}

/** Mensagem do "Perguntar pelo WhatsApp" das barracas sem cardápio. */
export function mensagemPergunta(f: Feirante): string {
  return `Olá! Vi a barraca ${f.nome} no site da Feira da Família. O que vocês têm hoje?`;
}

export function slugCategoria(categoria: string): string {
  return categoria
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Ordem das categorias como aparece no site oficial. */
export const ORDEM_CATEGORIAS = [
  "Alimentação",
  "Bebidas",
  "Doces",
  "Produtos locais",
  "Brinquedos / Entretenimento",
];

/** Cor e ícone de cada categoria (mapa, cartões sem foto, chips). */
export const CORES_CATEGORIA: Record<string, string> = {
  Alimentação: "var(--musgo)",
  Bebidas: "var(--mostarda)",
  Doces: "var(--terracota)",
  "Produtos locais": "var(--musgo-escuro)",
  "Brinquedos / Entretenimento": "#8a6bb0",
};
export const ICONES_CATEGORIA: Record<string, NomeIcone> = {
  Alimentação: "utensils",
  Bebidas: "glass-water",
  Doces: "cake-candles",
  "Produtos locais": "carrot",
  "Brinquedos / Entretenimento": "child-reaching",
};
export const corCategoria = (c: string) => CORES_CATEGORIA[c] ?? "var(--terracota)";
export const iconeCategoria = (c: string): NomeIcone => ICONES_CATEGORIA[c] ?? "store";

export type Categoria = { nome: string; slug: string; total: number };

/**
 * B02: categorias geradas a partir dos dados (só as que têm barraca), com a
 * contagem. Usada na Início, no mapa e em /feirantes, para tudo bater.
 */
export function categoriasComContagem(lista: Feirante[] = feirantes): Categoria[] {
  const totais = new Map<string, number>();
  for (const f of lista) totais.set(f.categoria, (totais.get(f.categoria) ?? 0) + 1);
  const ordem = (n: string) => (ORDEM_CATEGORIAS.includes(n) ? ORDEM_CATEGORIAS.indexOf(n) : ORDEM_CATEGORIAS.length);
  return [...totais.entries()]
    .map(([nome, total]) => ({ nome, slug: slugCategoria(nome), total }))
    .sort((a, b) => ordem(a.nome) - ordem(b.nome) || a.nome.localeCompare(b.nome, "pt-BR"));
}
