"use client";

import Link from "next/link";
import { useState } from "react";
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
  return (
    <header className="site-header">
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
                  <Link href={l.href} onClick={() => setAberto(false)}>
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
