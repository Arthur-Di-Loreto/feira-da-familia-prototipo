"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { feira } from "@/data/feira";
import { rastrear } from "@/lib/analytics";
import { fotoDe, precisaCadastro, mensagemPerfil, whatsappLink, whatsappNumero, type Feirante } from "@/lib/feirantes";
import { Icone } from "./Icone";

export function ModalPerfil({ f, aoFechar }: { f: Feirante; aoFechar: () => void }) {
  const fecharRef = useRef<HTMLButtonElement>(null);
  const foto = fotoDe(f);
  const numero = whatsappNumero(f);

  useEffect(() => {
    const anterior = document.activeElement as HTMLElement | null;
    fecharRef.current?.focus();
    const tecla = (e: KeyboardEvent) => e.key === "Escape" && aoFechar();
    document.addEventListener("keydown", tecla);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", tecla);
      document.body.style.overflow = "";
      anterior?.focus?.();
    };
  }, [aoFechar]);

  return (
    <div className="modal-fundo" onClick={aoFechar}>
      <div
        className="modal-perfil"
        role="dialog"
        aria-modal="true"
        aria-labelledby="perfil-nome"
        onClick={(e) => e.stopPropagation()}
      >
        <button ref={fecharRef} type="button" className="modal-fechar" aria-label="Fechar perfil" onClick={aoFechar}>
          <Icone nome="xmark" />
        </button>
        <div className="modal-rolagem">
          <div className={`modal-foto${foto ? "" : " modal-foto-vazia"}`}>
            {foto ? (
              <Image src={foto} alt={`Foto da ${f.nome}`} fill sizes="(max-width: 600px) 100vw, 420px" />
            ) : (
              <Icone nome="store" />
            )}
            <span className="modal-codigo">
              <small>Barraca</small>
              {f.codigo}
            </span>
          </div>
          <div className="modal-corpo">
            <span className="chip-categoria">{f.categoria}</span>
            {precisaCadastro(f) && <span className="selo-em-breve selo-em-linha">Em breve</span>}
            <h2 id="perfil-nome">{f.nome}</h2>
            {f.responsavel && <p className="modal-responsavel">com {f.responsavel}</p>}
            <p className="modal-descricao">{f.descricao}</p>
            {precisaCadastro(f) && <p className="cartao-aviso">Esta barraca ainda está completando o cadastro.</p>}
            <dl className="modal-info">
              <div>
                <dt>
                  <Icone nome="calendar" /> Funcionamento
                </dt>
                <dd>Sextas-feiras, {feira.horarioCurto}</dd>
              </div>
              <div>
                <dt>
                  <Icone nome="location-dot" /> Na feira
                </dt>
                <dd>Barraca {f.codigo}</dd>
              </div>
              {f.telefones.length > 0 && (
                <div>
                  <dt>
                    <Icone nome="phone" /> Telefone
                  </dt>
                  <dd>{f.telefones.join(" · ")}</dd>
                </div>
              )}
            </dl>
          </div>
        </div>
        <div className="modal-acoes">
          <Link
            className="btn btn-verde btn-bloco"
            href={`/feirantes/${f.slug}/cardapio`}
            onClick={() => rastrear("ver_cardapio", { barraca: f.codigo, local: "perfil" })}
          >
            <Icone nome="utensils" /> Ver cardápio
          </Link>
          {numero && (
            <a
              className="btn btn-whatsapp btn-bloco"
              href={whatsappLink(numero, mensagemPerfil(f))}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => rastrear("pedir_whatsapp", { barraca: f.codigo, local: "perfil" })}
            >
              <Icone nome="whatsapp" /> Chamar no WhatsApp
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
