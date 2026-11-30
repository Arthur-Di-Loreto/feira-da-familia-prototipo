"use client";

import { useMemo, useState } from "react";
import { rastrear } from "@/lib/analytics";
import { whatsappLink, type Feirante } from "@/lib/feirantes";
import { Icone } from "./Icone";

/** "R$ 25,00" -> 25; "Consultar" -> null */
function valorDe(preco: string): number | null {
  const m = preco.match(/R\$\s*([\d.]+,\d{2})/);
  return m ? Number(m[1].replace(/\./g, "").replace(",", ".")) : null;
}

const reais = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export function Carrinho({ f, numero }: { f: Feirante; numero: string | null }) {
  const [qtd, setQtd] = useState<Record<number, number>>({});
  const mudar = (i: number, d: number) =>
    setQtd((q) => {
      const n = Math.max(0, (q[i] ?? 0) + d);
      const novo = { ...q, [i]: n };
      if (n === 0) delete novo[i];
      return novo;
    });

  const linhas = useMemo(
    () =>
      Object.entries(qtd).map(([i, n]) => {
        const item = f.cardapio[Number(i)];
        return { ...item, n, valor: valorDe(item.preco) };
      }),
    [qtd, f.cardapio],
  );
  const totalItens = linhas.reduce((s, l) => s + l.n, 0);
  const total = linhas.reduce((s, l) => s + (l.valor ?? 0) * l.n, 0);
  const temConsultar = linhas.some((l) => l.valor === null);

  const mensagem = [
    `Olá! Vi a barraca ${f.nome} (${f.codigo}) no site da Feira da Família e gostaria de fazer um pedido:`,
    "",
    ...linhas.map((l) => `• ${l.n}x ${l.item} — ${l.valor !== null ? reais(l.valor * l.n) : "consultar preço"}`),
    "",
    `Total: ${reais(total)}${temConsultar ? " + itens a consultar" : ""}`,
  ].join("\n");

  return (
    <>
      <div className="cardapio-cabecalho">
        <h2 id="cardapio-titulo">Cardápio</h2>
        <span className="cardapio-contagem">
          {f.cardapio.length} {f.cardapio.length === 1 ? "item" : "itens"}
        </span>
      </div>
      <ul className="cardapio-lista">
        {f.cardapio.map((item, i) => (
          <li key={item.item} className="cardapio-item">
            <span className="cardapio-nome">{item.item}</span>
            <span className="cardapio-preco">{item.preco}</span>
            <span className="cardapio-qtd">
              {qtd[i] ? (
                <>
                  <button type="button" className="btn-redondo" aria-label={`Tirar um ${item.item}`} onClick={() => mudar(i, -1)}>
                    <Icone nome="minus" />
                  </button>
                  <span aria-live="polite">{qtd[i]}</span>
                </>
              ) : null}
              <button type="button" className="btn-redondo btn-mais" aria-label={`Adicionar ${item.item}`} onClick={() => mudar(i, 1)}>
                <Icone nome="plus" />
              </button>
            </span>
          </li>
        ))}
      </ul>

      {totalItens > 0 && (
        <aside className="carrinho" aria-label="Seu pedido">
          <div className="carrinho-resumo">
            <Icone nome="cart-shopping" />
            <span>
              {totalItens} {totalItens === 1 ? "item" : "itens"} · <strong>{reais(total)}</strong>
              {temConsultar && <small> + itens a consultar</small>}
            </span>
            <button type="button" className="carrinho-limpar" onClick={() => setQtd({})}>
              Limpar
            </button>
          </div>
          {numero ? (
            <a
              className="btn btn-whatsapp btn-bloco"
              href={whatsappLink(numero, mensagem)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => rastrear("pedir_whatsapp", { barraca: f.codigo, local: "carrinho" })}
            >
              <Icone nome="whatsapp" /> Enviar pedido pelo WhatsApp
            </a>
          ) : (
            <p className="carrinho-aviso">
              Esta barraca ainda não informou WhatsApp. Mostre o pedido na barraca {f.codigo}, na feira.
            </p>
          )}
        </aside>
      )}
    </>
  );
}
