// B02: busca sem diferenciar maiúsculas nem acentos, em nome, categoria,
// descrição, responsável e itens do cardápio. Sem dependências, para poder
// ser testada por script (scripts/verificar-urls.ts).
import type { Feirante } from "./feirantes";

/** "Açaí, PULA-pula!" -> "acai pula pula" */
export function normalizar(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function textoDaBarraca(f: Feirante): string {
  return normalizar(
    [f.nome, f.categoria, f.descricao, f.responsavel ?? "", f.codigo, ...f.cardapio.map((i) => i.item)].join(" "),
  );
}

/** Todas as palavras do termo precisam aparecer em algum campo da barraca. */
export function buscar(lista: Feirante[], termo: string, categoria: string | null = null): Feirante[] {
  const palavras = normalizar(termo).split(" ").filter(Boolean);
  return lista.filter((f) => {
    if (categoria && f.categoria !== categoria) return false;
    if (palavras.length === 0) return true;
    const texto = ` ${textoDaBarraca(f)} `;
    return palavras.every((p) => texto.includes(p));
  });
}

/** Termos de teste da RF-06 e a barraca que cada um deve encontrar. */
export const TERMOS_TESTE: [termo: string, codigoEsperado: string][] = [
  ["pastel", "B08"],
  ["yakisoba", "B01"],
  ["pamonha", "B03"],
  ["tambaqui", "B04"],
  ["batata", "B09"],
  ["açaí", "B15"],
  ["lasanha", "B13"],
  ["caldo de cana", "B18"],
  ["sushi", "B17"],
  ["pula-pula", "B19"],
];
