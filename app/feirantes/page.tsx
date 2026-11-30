import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { CartaoFeirante } from "@/components/CartaoFeirante";
import { Icone } from "@/components/Icone";
import { ListaFeirantes } from "@/components/ListaFeirantes";
import { feirantes, precisaCadastro } from "@/lib/feirantes";

export const metadata: Metadata = {
  title: "Nossos feirantes",
  description:
    "Conheça as barracas da Feira da Família, no Cristo Rei em Várzea Grande: comida caseira, bebidas, doces e artesanato, com cardápio e preços de cada uma.",
  alternates: { canonical: "/feirantes" },
};

export default function PaginaFeirantes() {
  return (
    <section className="section pagina-feirantes" aria-labelledby="feirantes-titulo">
      <div className="container">
        <Link className="link-voltar" href="/">
          <Icone nome="arrow-left" /> Voltar para a página inicial
        </Link>
        <p className="olho">Quem faz a feira</p>
        <h1 id="feirantes-titulo">Todos os participantes da nossa feira</h1>
        <p className="pagina-subtitulo">
          Gente de verdade, produtos de verdade — conheça quem faz a Feira da Família acontecer toda semana.
        </p>
        {/* Sem JavaScript (ou antes de carregar), a lista completa já aparece. */}
        <Suspense
          fallback={
            <div className="grade-feirantes">
              {[...feirantes.filter((f) => !precisaCadastro(f)), ...feirantes.filter(precisaCadastro)].map((f) => (
                <CartaoFeirante key={f.slug} f={f} />
              ))}
            </div>
          }
        >
          <ListaFeirantes />
        </Suspense>
      </div>
    </section>
  );
}
