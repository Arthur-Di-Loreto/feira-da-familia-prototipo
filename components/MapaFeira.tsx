import Link from "next/link";
import { categoriasComContagem, corCategoria, feirantes, slugCategoria } from "@/lib/feirantes";
import { Icone } from "./Icone";

// Posições das barracas copiadas do mapa do site oficial, como [coluna, fileira]
// numa grade de 4 colunas. As fileiras 1–3 ficam antes do corredor da
// entrada e as fileiras 4–5 depois dele. A grade (em vez de left/top em %)
// se ajusta à largura da tela: no celular cabe inteira, sem rolar para o lado.
const POSICOES: Record<string, [number, number]> = {
  B03: [1, 1], B06: [2, 1], B08: [3, 1], B14: [4, 1],
  B07: [1, 2], B02: [2, 2], B01: [3, 2], B17: [4, 2],
  B11: [1, 3], B12: [2, 3], B09: [3, 3], B18: [4, 3],
  B13: [1, 4], B10: [2, 4], B04: [3, 4], B19: [4, 4],
  B16: [1, 5], B05: [2, 5], B15: [3, 5],
};
/** Linha da grade de cada fileira: a linha 4 é o corredor da entrada. */
const LINHA_DA_FILEIRA = [0, 1, 2, 3, 5, 6];

// B04: componente de servidor. O filtro usa botões de rádio + CSS (:has),
// então não precisa de JavaScript no navegador.
export function MapaFeira() {
  const categorias = categoriasComContagem();
  const regras = categorias
    .map(({ slug: s }) => {
      return `.mapa-wrapper:has(#mapa-f-${s}:checked) .mapa-banca:not([data-categoria="${s}"]){opacity:.25}`;
    })
    .join("");

  return (
    <div className="mapa-wrapper">
      <style>{regras}</style>
      <fieldset className="mapa-filtros">
        <legend className="sr-only">Filtrar o mapa por categoria</legend>
        <input className="sr-only" type="radio" name="mapa-filtro" id="mapa-f-todas" defaultChecked />
        <label className="mapa-filtro" htmlFor="mapa-f-todas">
          Todas <span className="mapa-filtro-n">{feirantes.length}</span>
        </label>
        {categorias.map(({ nome: c, slug: s, total }) => {
          return (
            <span key={c} className="mapa-filtro-item">
              <input className="sr-only" type="radio" name="mapa-filtro" id={`mapa-f-${s}`} />
              <label className="mapa-filtro" htmlFor={`mapa-f-${s}`}>
                <span className="legenda-cor" style={{ background: corCategoria(c) }} aria-hidden="true" />
                {c} <span className="mapa-filtro-n">{total}</span>
              </label>
            </span>
          );
        })}
      </fieldset>
      <div className="mapa-rolagem">
        <div className="mapa-area">
          <div className="mapa-corredor" aria-hidden="true" />
          {feirantes.map((f) => {
            const [coluna, fileira] = POSICOES[f.codigo] ?? [4, 5];
            return (
              <Link
                key={f.slug}
                href={`/feirantes?perfil=${f.slug}`}
                prefetch={false}
                className="mapa-banca"
                style={{
                  gridColumn: coluna,
                  gridRow: LINHA_DA_FILEIRA[fileira],
                  ["--cor-banca" as string]: corCategoria(f.categoria),
                }}
                data-categoria={slugCategoria(f.categoria)}
              >
                <span className="banca-3d" aria-hidden="true">
                  <span className="banca-toldo" />
                  <span className="banca-balcao" />
                </span>
                <span className="banca-rotulo">
                  <span className="banca-codigo">{f.codigo}</span>
                  <span className="banca-nome">{f.nome}</span>
                  <span className="sr-only"> ({f.categoria})</span>
                </span>
              </Link>
            );
          })}
          <div className="mapa-entrada">
            <span className="mapa-entrada-marca" aria-hidden="true">
              <Icone nome="door-open" />
            </span>
            <span className="mapa-entrada-etiqueta">Entrada</span>
          </div>
          <div className="voce-esta-aqui">
            <span className="voce-esta-aqui-marca" aria-hidden="true">
              <Icone nome="person" />
            </span>
            <span className="voce-esta-aqui-etiqueta">Você está aqui</span>
          </div>
        </div>
      </div>
      <p className="mapa-dica">
        <Icone nome="hand-pointer" /> Toque numa barraca para ver o perfil e o cardápio.
      </p>
    </div>
  );
}
