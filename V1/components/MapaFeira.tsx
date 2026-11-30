import Link from "next/link";
import { categoriasComContagem, corCategoria, feirantes, slugCategoria } from "@/lib/feirantes";
import { Icone } from "./Icone";

// Posições das barracas copiadas do mapa do site oficial (left/top em %).
const POSICOES: Record<string, [number, number]> = {
  B03: [10, 20], B06: [32.5, 20], B08: [60, 20], B14: [85, 20],
  B07: [10, 37.5], B02: [32.5, 37.5], B01: [60, 37.5], B17: [85, 37.5],
  B11: [10, 55], B12: [32.5, 55], B09: [60, 55], B18: [85, 55],
  B13: [10, 72.5], B10: [32.5, 72.5], B04: [60, 72.5], B19: [85, 72.5],
  B16: [10, 90], B05: [32.5, 90], B15: [60, 90],
};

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
            const [left, top] = POSICOES[f.codigo] ?? [50, 50];
            return (
              <Link
                key={f.slug}
                href={`/feirantes?perfil=${f.slug}`}
                prefetch={false}
                className="mapa-banca"
                style={{ left: `${left}%`, top: `${top}%`, ["--cor-banca" as string]: corCategoria(f.categoria) }}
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
