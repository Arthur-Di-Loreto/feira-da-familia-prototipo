import Image from "next/image";
import Link from "next/link";
import { corCategoria, fotoDe, iconeCategoria, precisaCadastro, type Feirante } from "@/lib/feirantes";
import { Icone } from "./Icone";
import { LinkRastreado } from "./LinkRastreado";

export function CartaoFeirante({ f }: { f: Feirante }) {
  const foto = fotoDe(f);
  const emBreve = precisaCadastro(f);
  return (
    <article className={`cartao-feirante${emBreve ? " cartao-em-breve" : ""}`} style={{ ["--cor-cat" as string]: corCategoria(f.categoria) }}>
      <div className="cartao-foto">
        {foto ? (
          <Image src={foto} alt={`Foto da ${f.nome}`} width={400} height={300} sizes="(max-width: 600px) calc(100vw - 52px), 340px" />
        ) : (
          // Sem foto: fundo e ícone da categoria (não é foto inventada).
          <div className="cartao-foto-vazia" aria-hidden="true">
            <Icone nome={iconeCategoria(f.categoria)} />
          </div>
        )}
        <span className="cartao-codigo">{f.codigo}</span>
        {emBreve && <span className="selo-em-breve">Em breve</span>}
      </div>
      <div className="cartao-corpo">
        <span className="chip-categoria">{f.categoria}</span>
        <h3 className="cartao-nome">{f.nome}</h3>
        {/* B02: "A definir" não aparece como se fosse nome. */}
        {f.responsavel ? <p className="cartao-responsavel">com {f.responsavel}</p> : null}
        <p className="cartao-descricao">{f.descricao}</p>
        {emBreve && <p className="cartao-aviso">Estamos montando esta barraca. Passe lá na sexta!</p>}
        <div className="cartao-links">
          <Link className="cartao-link" href={`/feirantes?perfil=${f.slug}`} scroll={false} prefetch={false}>
            Ver barraca <Icone nome="arrow-right" />
          </Link>
          <LinkRastreado
            interno
            className="cartao-link cartao-link-cardapio"
            href={`/feirantes/${f.slug}/cardapio`}
            evento="ver_cardapio"
            dados={{ barraca: f.codigo, local: "cartao" }}
          >
            <Icone nome="utensils" /> Ver cardápio
          </LinkRastreado>
        </div>
      </div>
    </article>
  );
}
