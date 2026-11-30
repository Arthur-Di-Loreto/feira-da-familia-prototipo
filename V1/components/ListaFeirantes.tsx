"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { rastrear } from "@/lib/analytics";
import { buscar } from "@/lib/busca";
import { categoriasComContagem, feirantes, getFeirante, precisaCadastro } from "@/lib/feirantes";
import { CartaoFeirante } from "./CartaoFeirante";
import { Icone } from "./Icone";
import { ModalPerfil } from "./ModalPerfil";

// B02: chips gerados dos dados (sem categoria vazia), com contagem;
// busca sem acento em nome, categoria, descrição e cardápio; estado na URL.
const CATEGORIAS = categoriasComContagem();

export function ListaFeirantes() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const qUrl = params.get("q") ?? "";
  // ?cat= (novo) ou ?categoria= (links antigos do site oficial)
  const catSlug = params.get("cat") ?? params.get("categoria");
  const categoria = CATEGORIAS.find((c) => c.slug === catSlug) ?? null;
  const perfil = params.get("perfil");
  const aberto = perfil ? getFeirante(perfil) : undefined;

  const [termo, setTermo] = useState(qUrl);
  const [termoAtivo, setTermoAtivo] = useState(qUrl);

  const atualizarUrl = useCallback(
    (mudancas: Record<string, string | null>) => {
      const p = new URLSearchParams(window.location.search);
      p.delete("categoria");
      for (const [k, v] of Object.entries(mudancas)) {
        if (v) p.set(k, v);
        else p.delete(k);
      }
      const qs = p.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [pathname, router],
  );

  // Debounce de 150 ms: a lista atualiza enquanto a pessoa digita.
  useEffect(() => {
    if (termo === termoAtivo) return;
    const t = setTimeout(() => {
      setTermoAtivo(termo);
      atualizarUrl({ q: termo.trim() || null });
    }, 150);
    return () => clearTimeout(t);
  }, [termo, termoAtivo, atualizarUrl]);

  const lista = useMemo(() => buscar(feirantes, termoAtivo, categoria?.nome ?? null), [termoAtivo, categoria]);
  // Barracas prontas primeiro; as que ainda estão se cadastrando vão para o fim.
  const prontas = lista.filter((f) => !precisaCadastro(f));
  const emCadastro = lista.filter(precisaCadastro);

  // Evento de busca só quando a pessoa para de digitar (1 s).
  useEffect(() => {
    const t = termoAtivo.trim();
    if (!t) return;
    const id = setTimeout(() => rastrear("busca", { termo: t.slice(0, 40), resultados: lista.length }), 1000);
    return () => clearTimeout(id);
  }, [termoAtivo, lista.length]);

  const escolherCategoria = (slug: string | null) => {
    if (slug) rastrear("filtro_categoria", { categoria: slug });
    atualizarUrl({ cat: slug });
  };

  const limpar = () => {
    setTermo("");
    setTermoAtivo("");
    atualizarUrl({ q: null, cat: null });
  };

  const fechar = useCallback(() => atualizarUrl({ perfil: null, origem: null }), [atualizarUrl]);

  return (
    <>
      <form className="busca-caixa" role="search" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="busca" className="busca-rotulo">
          O que você está procurando?
        </label>
        <div className="busca-campo">
          <Icone nome="magnifying-glass" />
          <input
            id="busca"
            name="q"
            type="search"
            placeholder="Ex.: pastel, açaí, yakisoba..."
            value={termo}
            onChange={(e) => setTermo(e.target.value)}
            autoComplete="off"
            enterKeyHint="search"
          />
        </div>
        <div className="chips" role="group" aria-label="Filtrar por categoria">
          <button
            type="button"
            className={`chip${categoria === null ? " is-ativo" : ""}`}
            aria-pressed={categoria === null}
            onClick={() => escolherCategoria(null)}
          >
            Todas <span className="chip-n">{feirantes.length}</span>
          </button>
          {CATEGORIAS.map((c) => (
            <button
              key={c.slug}
              type="button"
              className={`chip${categoria?.slug === c.slug ? " is-ativo" : ""}`}
              aria-pressed={categoria?.slug === c.slug}
              onClick={() => escolherCategoria(c.slug)}
            >
              {c.nome} <span className="chip-n">{c.total}</span>
            </button>
          ))}
        </div>
      </form>

      <p className="contador-resultados" role="status" aria-live="polite">
        {lista.length === 1 ? "1 barraca encontrada" : `${lista.length} barracas encontradas`}
        {categoria ? ` em ${categoria.nome}` : ""}
      </p>

      {lista.length > 0 ? (
        <>
          {prontas.length > 0 && (
            <div className="grade-feirantes">
              {prontas.map((f) => (
                <CartaoFeirante key={f.slug} f={f} />
              ))}
            </div>
          )}
          {emCadastro.length > 0 && (
            <section className="grupo-cadastro" aria-labelledby="titulo-cadastro">
              <h2 id="titulo-cadastro">Completando o cadastro</h2>
              <p>
                {emCadastro.length === 1 ? "Esta barraca está" : `Estas ${emCadastro.length} barracas estão`} na feira toda
                sexta, mas ainda estão completando o cadastro no site. Passe lá para conhecer!
              </p>
              <div className="grade-feirantes">
                {emCadastro.map((f) => (
                  <CartaoFeirante key={f.slug} f={f} />
                ))}
              </div>
            </section>
          )}
        </>
      ) : (
        <div className="sem-resultados">
          <h2>Nenhuma barraca encontrada</h2>
          <p>
            Não achamos nada para <strong>“{termoAtivo}”</strong>
            {categoria ? ` em ${categoria.nome}` : ""}. Tente outra palavra, como “pastel” ou “suco”.
          </p>
          <button type="button" className="btn btn-verde" onClick={limpar}>
            Limpar busca
          </button>
        </div>
      )}

      {aberto && <ModalPerfil f={aberto} aoFechar={fechar} />}
    </>
  );
}
