import Link from "next/link";
import { feira } from "@/data/feira";
import { Icone } from "./Icone";
import { Bandeirinhas } from "./Bandeirinhas";
import { BalaoWhatsapp } from "./BalaoWhatsapp";
import { LinkRastreado } from "./LinkRastreado";
import { MarcaFeira } from "./Logo";

export function Rodape() {
  return (
    <footer className="site-footer" id="contato">
      <Bandeirinhas className="rodape-bandeirinhas" quantidade={26} />
      <div className="container">
        <div className="footer-grid">
          <div className="footer-marca">
            <Link className="logo logo-footer" href="/">
              <MarcaFeira tamanho={44} />
              <span className="logo-text">Feira da Família</span>
            </Link>
            <p className="footer-slogan">Feita pela comunidade, para a comunidade.</p>
            <p className="footer-texto">
              Feira comunitária do bairro Cristo Rei, em Várzea Grande, organizada pelos próprios moradores e
              feirantes.
            </p>
          </div>
          <div>
            <h2 className="footer-titulo">Quando e onde</h2>
            <ul className="footer-lista">
              <li>
                <Icone nome="location-dot" /> {feira.enderecoLinha1}
              </li>
              <li>
                <Icone nome="calendar-days" /> {feira.diaSemana}, {feira.horarioCurto}
              </li>
              <li>
                <a href={feira.whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <Icone nome="whatsapp" /> Fale com a gente
                </a>
              </li>
              <li>
                <LinkRastreado
                  href={feira.instagramUrl}
                  evento="clique_instagram"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icone nome="instagram" /> {feira.instagram}
                </LinkRastreado>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="footer-titulo">Passeie pelo site</h2>
            <ul className="footer-lista">
              <li>
                <Link href="/">Início</Link>
              </li>
              <li>
                <Link href="/feirantes">Feirantes</Link>
              </li>
              <li>
                <Link href="/#sobre">Conheça a feira</Link>
              </li>
              <li>
                <Link href="/#mapa">Mapa das barracas</Link>
              </li>
              <li>
                <Link href="/#participe">Quero participar</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-base">
          <p>Fortalecendo pessoas, famílias e o comércio local do Cristo Rei.</p>
          <p>
            <Link href="/melhorias">Veja o que melhoramos</Link> · © 2026 Feira da Família
          </p>
        </div>
      </div>
      <a
        className="whatsapp-flutuante"
        href={feira.whatsappUrlComTexto}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Fale com a organização pelo WhatsApp"
      >
        <Icone nome="whatsapp" />
      </a>
      <BalaoWhatsapp />
    </footer>
  );
}
