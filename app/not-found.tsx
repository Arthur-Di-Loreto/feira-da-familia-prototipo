import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Página não encontrada",
  robots: { index: false },
};

export default function NaoEncontrada() {
  return (
    <section className="section pagina-404" aria-labelledby="titulo-404">
      <div className="container">
        <svg className="ilustracao-404" viewBox="0 0 200 140" role="img" aria-label="Barraca de feira fechada, com uma bandeirinha">
          <rect x="30" y="58" width="140" height="58" rx="8" fill="var(--papel)" stroke="var(--borda)" strokeWidth="3" />
          <path d="M22 58 40 22h120l18 36Z" fill="var(--terracota)" />
          <path d="M60 22 52 58M100 22v36M140 22l8 36" stroke="#fff" strokeWidth="8" />
          <g className="bandeira-404">
            <path d="M160 22V2" stroke="var(--cacau-suave)" strokeWidth="2" />
            <path d="M161 3h22l-6 7 6 7h-22Z" fill="var(--mostarda)" />
          </g>
          <rect x="40" y="116" width="8" height="16" fill="var(--areia-escura)" />
          <rect x="152" y="116" width="8" height="16" fill="var(--areia-escura)" />
          <text x="100" y="98" textAnchor="middle" fontSize="28" fontWeight="800" fill="var(--musgo)">
            404
          </text>
        </svg>
        <h1 id="titulo-404">Essa barraca não existe… mas a feira sim!</h1>
        <p>O endereço pode ter mudado ou ter sido digitado errado. Que tal voltar para a feira?</p>
        <div className="hero-acoes">
          <Link className="btn btn-verde" href="/">
            Voltar ao início
          </Link>
          <Link className="btn btn-contorno" href="/feirantes">
            Ver feirantes
          </Link>
        </div>
      </div>
    </section>
  );
}
