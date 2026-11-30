import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Carrinho } from "@/components/Carrinho";
import { Icone } from "@/components/Icone";
import { LinkRastreado } from "@/components/LinkRastreado";
import { feira } from "@/data/feira";
import {
  feirantes,
  fotoDe,
  getFeirante,
  precisaCadastro,
  mensagemPergunta,
  whatsappLink,
  whatsappNumero,
} from "@/lib/feirantes";

export const dynamicParams = false;

export function generateStaticParams() {
  return feirantes.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: PageProps<"/feirantes/[slug]/cardapio">): Promise<Metadata> {
  const { slug } = await params;
  const f = getFeirante(slug);
  if (!f) return {};
  return {
    title: `Cardápio da ${f.nome}`,
    description: `${f.descricao} Barraca ${f.codigo} da Feira da Família, toda sexta no Cristo Rei, Várzea Grande. Veja os preços e peça pelo WhatsApp.`,
    alternates: { canonical: `/feirantes/${f.slug}/cardapio` },
  };
}

export default async function PaginaCardapio({ params }: PageProps<"/feirantes/[slug]/cardapio">) {
  const { slug } = await params;
  const f = getFeirante(slug);
  if (!f) notFound();
  const foto = fotoDe(f);
  const numero = whatsappNumero(f);

  return (
    <>
      <section className="cardapio-hero" aria-labelledby="barraca-nome">
        <div className="container">
          <Link className="btn btn-claro btn-small" href="/feirantes">
            <Icone nome="arrow-left" /> Todos os feirantes
          </Link>
          <div className="cardapio-hero-grid">
            <div className="cardapio-avatar">
              {foto ? (
                <Image src={foto} alt={`Foto da ${f.nome}`} width={160} height={160} sizes="160px" preload />
              ) : (
                <Icone nome="store" />
              )}
            </div>
            <div>
              <span className="chip-categoria">{f.categoria}</span>
              {precisaCadastro(f) && <span className="selo-em-breve selo-em-linha">Em breve</span>}
              <h1 id="barraca-nome">{f.nome}</h1>
              <p className="cardapio-descricao">{f.descricao}</p>
              {precisaCadastro(f) && <p className="cartao-aviso">Esta barraca ainda está completando o cadastro.</p>}
              <ul className="cardapio-etiquetas">
                <li>
                  <Icone nome="location-dot" /> Barraca {f.codigo}
                </li>
                <li>
                  <Icone nome="calendar" /> Sextas-feiras, {feira.horarioCurto}
                </li>
                {f.responsavel && (
                  <li>
                    <Icone nome="user" /> {f.responsavel}
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section cardapio-secao" aria-labelledby="cardapio-titulo">
        <div className="container">
          {f.cardapio.length > 0 ? (
            <>
              <ol className="passos">
                <li>
                  <span className="passo-n">1</span>
                  <div>
                    <strong>Escolha os itens</strong>
                    <span>Toque no + para adicionar.</span>
                  </div>
                </li>
                <li>
                  <span className="passo-n">2</span>
                  <div>
                    <strong>Revise o pedido</strong>
                    <span>Ajuste as quantidades no seu carrinho.</span>
                  </div>
                </li>
                <li>
                  <span className="passo-n">3</span>
                  <div>
                    <strong>Envie pelo WhatsApp</strong>
                    <span>A conversa abre direto com a barraca.</span>
                  </div>
                </li>
              </ol>
              <Carrinho f={f} numero={numero} />
            </>
          ) : (
            <div className="cardapio-vazio">
              <h2 id="cardapio-titulo">O cardápio desta barraca ainda está sendo preparado</h2>
              <p>
                Enquanto isso, você pode passar na barraca {f.codigo} na feira
                {numero ? " ou perguntar direto pelo WhatsApp o que tem hoje" : ""}.
              </p>
              {numero && (
                <LinkRastreado
                  className="btn btn-whatsapp"
                  href={whatsappLink(numero, mensagemPergunta(f))}
                  evento="pedir_whatsapp"
                  dados={{ barraca: f.codigo, local: "sem-cardapio" }}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icone nome="whatsapp" /> Perguntar pelo WhatsApp
                </LinkRastreado>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
