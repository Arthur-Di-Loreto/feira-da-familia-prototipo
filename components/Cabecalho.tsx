"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icone } from "./Icone";
import { MarcaFeira } from "./Logo";

const LINKS = [
  { href: "/#sobre", rotulo: "A feira" },
  { href: "/feirantes", rotulo: "Feirantes" },
  { href: "/#mapa", rotulo: "Mapa" },
  { href: "/#localizacao", rotulo: "Como chegar" },
  { href: "/#participe", rotulo: "Participe" },
  { href: "/#contato", rotulo: "Contato" },
];

export function Cabecalho() {
  const [aberto, setAberto] = useState(false);
  const [rolou, setRolou] = useState(false);
  const [atual, setAtual] = useState<string | null>(null);
  const pathname = usePathname();

  // P8: sombra mais forte depois de rolar (sem mudar a altura: CLS = 0).
  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 24);
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => window.removeEventListener("scroll", aoRolar);
  }, []);

  // P8: destaca no menu a seção que está na tela (só na Início).
  useEffect(() => {
    setAtual(pathname.startsWith("/feirantes") ? "/feirantes" : null);
    if (pathname !== "/" || !("IntersectionObserver" in window)) return;
    const secoes = LINKS.map((l) => l.href.split("#")[1])
      .filter(Boolean)
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) if (e.isIntersecting) setAtual(`/#${e.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    secoes.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [pathname]);

  return (
    <header className={`site-header${rolou ? " is-rolado" : ""}`}>
      <div className="container">
        <div className="header-pilula">
          <Link className="logo" aria-label="Feira da Família - Início" href="/">
            <MarcaFeira />
            <span className="logo-text">Feira da Família</span>
          </Link>
          <nav id="main-nav" className={`main-nav${aberto ? " is-aberto" : ""}`} aria-label="Menu principal">
            <ul>
              {LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={() => setAberto(false)}
                    aria-current={atual === l.href ? (l.href.includes("#") ? "location" : "page") : undefined}
                  >
                    {l.rotulo}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="header-actions">
            <Link className="btn btn-acento btn-small header-cta" href="/#localizacao">
              <Icone nome="location-dot" /> Visite a feira
            </Link>
            <button
              type="button"
              className="hamburger"
              aria-label={aberto ? "Fechar menu de navegação" : "Abrir menu de navegação"}
              aria-expanded={aberto}
              aria-controls="main-nav"
              onClick={() => setAberto((v) => !v)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
