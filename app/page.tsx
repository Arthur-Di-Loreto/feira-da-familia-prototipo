import Image from "next/image";
import Link from "next/link";
import { Bandeirinhas } from "@/components/Bandeirinhas";
import { CartaoFeirante } from "@/components/CartaoFeirante";
import { Icone, type NomeIcone } from "@/components/Icone";
import { LinkRastreado } from "@/components/LinkRastreado";
import { MapaFeira } from "@/components/MapaFeira";
import { MapaGoogle } from "@/components/MapaGoogle";
import { SeloFeira } from "@/components/SeloFeira";
import { feira, mapsBuscaUrl, mapsRotaUrl, whatsappParticipar } from "@/data/feira";
import { categoriasComContagem, feirantes, fotoDe } from "@/lib/feirantes";
import { DESCRICAO_SITE, SITE_URL } from "@/lib/site";

const CATEGORIAS_FOTO: Record<string, { foto: string; icone: NomeIcone }> = {
  Alimentação: { foto: "/img/otimizado/feira10.webp", icone: "utensils" },
  Bebidas: { foto: "/img/otimizado/feira8.webp", icone: "glass-water" },
  Doces: { foto: "/img/otimizado/feira7.webp", icone: "cake-candles" },
  "Produtos locais": { foto: "/img/otimizado/feira5.webp", icone: "carrot" },
  "Brinquedos / Entretenimento": { foto: "/img/otimizado/feira6.webp", icone: "child-reaching" },
};

const MOTIVOS: { titulo: string; texto: string; foto: string; alt: string; icone: NomeIcone }[] = [
  {
    titulo: "Produtos locais",
    texto: "Alimentos, bebidas e produtos preparados pelos próprios feirantes, com carinho e tradição.",
    foto: "/img/otimizado/feira5.webp",
    alt: "Bolos caseiros embalados em uma banca da feira",
    icone: "leaf",
  },
  {
    titulo: "Feita pela comunidade",
    texto: "Ao comprar na feira, você fortalece pequenos comerciantes e famílias do nosso próprio bairro.",
    foto: "/img/otimizado/feiracopadeconoite.webp",
    alt: "Mesas decoradas e moradores entre as barracas à noite",
    icone: "people-group",
  },
  {
    titulo: "Comida de verdade",
    texto: "Espetinho, pastel, caldo de cana, doces caseiros: o jantar de sexta resolvido em família.",
    foto: "/img/otimizado/feiracomida.webp",
    alt: "Panela de arroz com cheiro-verde preparada na feira",
    icone: "utensils",
  },
  {
    titulo: "Sabores e histórias",
    texto: "Cada barraca tem sua própria história, seus produtos e sua identidade dentro da nossa feira.",
    foto: "/img/otimizado/feira12.webp",
    alt: "Feirante sorrindo em sua barraca de yakisoba",
    icone: "book-open",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: feira.nome,
  description: DESCRICAO_SITE,
  url: SITE_URL,
  image: `${SITE_URL}/opengraph-image.jpg`,
  address: {
    "@type": "PostalAddress",
    streetAddress: feira.rua && feira.numero ? `${feira.rua}, ${feira.numero}` : feira.enderecoLinha1,
    addressLocality: feira.enderecoLinha2,
    addressRegion: feira.uf,
    addressCountry: "BR",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: "https://schema.org/Friday",
    opens: feira.abre,
    closes: feira.fecha,
  },
  telephone: `+${feira.whatsapp}`,
  sameAs: [feira.instagramUrl.replace("https://instagram.com", "https://www.instagram.com")],
};

export default function Inicio() {
  const destaques = feirantes.filter((f) => fotoDe(f)).slice(0, 4);
  const categorias = categoriasComContagem();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Banner */}
      <section className="hero" aria-labelledby="hero-titulo">
        <Bandeirinhas className="hero-bandeirinhas" quantidade={22} />
        <div className="container hero-grid">
          <div className="hero-texto">
            <p className="olho">Feira da Família</p>
            <h1 id="hero-titulo">
              Sexta é dia de{" "}
              <span className="pincel">
                Feira!
                <svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M4 14 C 50 4, 120 4, 196 10" pathLength="1" />
                </svg>
              </span>
            </h1>
            <SeloFeira />
            <p className="hero-descricao">
              Comida boa, produtos locais e aquele encontro que já faz parte do nosso bairro.
            </p>
            <div className="hero-acoes">
              <Link className="btn btn-acento" href="#sobre">
                Conheça nossa feira <Icone nome="arrow-right" />
              </Link>
              <Link className="btn btn-contorno" href="/feirantes">
                Conhecer os feirantes
              </Link>
            </div>
          </div>
          <div className="hero-moldura">
            <Image
              src="/img/otimizado/feirageralnoite.webp"
              alt="Famílias caminhando entre as barracas em uma feira comunitária de bairro"
              fill
              sizes="(max-width: 900px) calc(100vw - 32px), 600px"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      {/* O que tem na feira */}
      <section className="section" aria-labelledby="categorias-titulo">
        <div className="container">
          <div className="cabecalho-dividido">
            <div>
              <p className="olho">O que tem na feira</p>
              <h2 id="categorias-titulo">Escolha por onde começar</h2>
            </div>
            <Link className="btn btn-contorno" href="/feirantes">
              Ver todas as {feirantes.length} barracas <Icone nome="arrow-right" />
            </Link>
          </div>
          <ul className="categorias-grid">
            {categorias.map(({ nome: c, slug, total }) => (
              <li key={c}>
                <Link className="categoria-cartao" href={`/feirantes?cat=${slug}`} prefetch={false}>
                  <Image src={CATEGORIAS_FOTO[c]?.foto ?? "/img/otimizado/feira1.webp"} alt="" fill sizes="(max-width: 600px) 45vw, (max-width: 900px) 30vw, 210px" />
                  <span className="categoria-rotulo">
                    <span className="categoria-icone">
                      <Icone nome={CATEGORIAS_FOTO[c]?.icone ?? "store"} />
                    </span>
                    <span>
                      {c} <span className="categoria-total">({total})</span>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Nossa história */}
      <section className="section historia" id="sobre" aria-labelledby="historia-titulo">
        <div className="historia-grid">
          <div className="historia-fotos">
            <Image className="historia-foto-grande" src="/img/otimizado/feirageralnoite.webp" alt="Feira à noite, cheia de famílias sob as bandeirinhas" width={900} height={675} sizes="(max-width: 900px) 100vw, 50vw" />
            <Image className="historia-foto-pequena" src="/img/otimizado/feira9.webp" alt="Feirante sorrindo e mostrando o cardápio da sua barraca" width={400} height={500} sizes="(max-width: 900px) 42vw, 240px" />
          </div>
          <div className="historia-texto">
            <p className="olho">Nossa história</p>
            <h2 id="historia-titulo">O coração do nosso bairro</h2>
            <p className="historia-lead">
              Desde o seu registro, em {feira.registro}, a Feira da Família transformou o ritmo da nossa
              comunidade. O que nasceu como um pequeno ponto de encontro se tornou um verdadeiro símbolo de união,
              afeto e resistência, sob a liderança dedicada de {feira.lideranca}. Em 2026, a iniciativa ganhou um
              novo impulso com a chegada de {feira.coordenadora} para agregar como coordenadora, fortalecendo ainda
              mais esse trabalho.
            </p>
            <p>
              Toda sexta-feira à noite, o espaço ganha vida. Hoje, são {feirantes.length} feirantes que encontram na feira a
              oportunidade de expor seus produtos, gerar renda para suas famílias e oferecer o melhor em alimentos e
              serviços para os moradores.
            </p>
            <p>
              Mesmo enfrentando desafios diários como a falta de apoio e atos de vandalismo, a equipe e a comunidade
              mantêm o espaço limpo, organizado e acolhedor. Mais do que um local de compras, a feira é onde vizinhos
              se encontram e fortalecem o comércio local.
            </p>
            <p>
              Com planos de trazer cada vez mais melhorias para a nossa estrutura, o convite a todos os moradores é
              simples e de coração: venha somar com a nossa comunidade e vivenciar a Feira da Família!
            </p>
            <dl className="historia-numeros">
              <div>
                <dt data-contar="2008" data-contar-de="1990">2008</dt>
                <dd>feira registrada em 6 de dezembro</dd>
              </div>
              <div>
                <dt data-contar={feirantes.length}>{feirantes.length}</dt>
                <dd>feirantes do bairro</dd>
              </div>
              <div>
                <dt>Sexta</dt>
                <dd>à noite, toda semana</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Por que vir */}
      <section className="section secao-areia" aria-labelledby="motivos-titulo">
        <div className="container">
          <div className="cabecalho-dividido">
            <div>
              <p className="olho">Por que vir</p>
              <h2 id="motivos-titulo">Um passeio bom para o corpo e para o bairro</h2>
            </div>
            <p className="cabecalho-apoio">
              Mais do que compras: é o lugar onde a vizinhança se encontra, as crianças brincam e cada barraca tem um
              nome e um rosto.
            </p>
          </div>
          <ul className="motivos-grid">
            {MOTIVOS.map((m) => (
              <li key={m.titulo}>
                <div className="motivo-cartao">
                  <Image src={m.foto} alt={m.alt} width={400} height={300} sizes="(max-width: 600px) 100vw, (max-width: 960px) 50vw, 260px" />
                  <span className="motivo-icone">
                    <Icone nome={m.icone} />
                  </span>
                  <h3>{m.titulo}</h3>
                  <p>{m.texto}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Gente de verdade */}
      <section className="section" aria-labelledby="gente-titulo">
        <div className="container">
          <div className="cabecalho-dividido">
            <div>
              <p className="olho">Gente de verdade</p>
              <h2 id="gente-titulo">Conheça nossos feirantes</h2>
            </div>
            <Link className="btn btn-contorno" href="/feirantes">
              Ver todos os {feirantes.length} feirantes <Icone nome="arrow-right" />
            </Link>
          </div>
          <div className="grade-feirantes grade-destaques">
            {destaques.map((f) => (
              <CartaoFeirante key={f.slug} f={f} />
            ))}
          </div>
        </div>
      </section>

      {/* Faixa de fotos */}
      <section className="galeria" aria-label="Fotos da feira">
        <Image className="galeria-a" src="/img/otimizado/feira1.webp" alt="Corredor da feira com mesas xadrez e chão pintado" width={600} height={600} sizes="(max-width: 900px) 50vw, 25vw" />
        <Image className="galeria-b" src="/img/otimizado/feira2.webp" alt="Batata recheada com calabresa e molhos" width={600} height={600} sizes="(max-width: 900px) 50vw, 25vw" />
        <Image className="galeria-c" src="/img/otimizado/feira10.webp" alt="Feirante preparando carne na chapa" width={600} height={600} sizes="(max-width: 900px) 50vw, 25vw" />
        <div className="galeria-d">
          <Image src="/img/otimizado/feira4.webp" alt="Feirantes da barraca de sucos e açaí" width={900} height={675} sizes="(max-width: 900px) 100vw, 30vw" />
          <p className="galeria-etiqueta">
            <strong>Toda sexta-feira</strong>
            <span>{feira.horario}</span>
          </p>
        </div>
        <Image className="galeria-e" src="/img/otimizado/feiracopadeco.webp" alt="Mesas da feira enfeitadas de verde e amarelo" width={600} height={600} sizes="(max-width: 900px) 50vw, 25vw" />
      </section>

      {/* Dê uma volta – mapa das barracas */}
      <section className="section secao-areia mapa-feira" id="mapa" aria-labelledby="mapa-titulo">
        <div className="container">
          <div className="cabecalho-dividido">
            <div>
              <p className="olho">Dê uma volta</p>
              <h2 id="mapa-titulo">Encontre sua barraca favorita</h2>
            </div>
            <p className="cabecalho-apoio">
              Veja como as barracas estão distribuídas e filtre por tipo de produto para achar o que procura.
            </p>
          </div>
          <MapaFeira />
        </div>
      </section>

      {/* Como chegar */}
      <section className="section como-chegar" id="localizacao" aria-labelledby="chegar-titulo">
        <div className="container como-chegar-grid">
          <div>
            <p className="olho">Como chegar</p>
            <h2 id="chegar-titulo">Venha visitar a gente</h2>
            <ul className="info-lista">
              <li>
                <span className="info-icone">
                  <Icone nome="location-dot" />
                </span>
                <div>
                  <span className="info-rotulo">Endereço</span>
                  <strong>{feira.enderecoLinha1}</strong>
                  <span>{feira.enderecoLinha2}</span>
                </div>
              </li>
              <li>
                <span className="info-icone">
                  <Icone nome="calendar-days" />
                </span>
                <div>
                  <span className="info-rotulo">Funcionamento</span>
                  <strong>{feira.diaSemana}</strong>
                  <span>{feira.horario}</span>
                </div>
              </li>
              <li>
                <span className="info-icone">
                  <Icone nome="whatsapp" />
                </span>
                <div>
                  <span className="info-rotulo">Dúvidas</span>
                  <a href={feira.whatsappUrl} target="_blank" rel="noopener noreferrer">
                    <strong>Fale com a organização</strong>
                  </a>
                </div>
              </li>
            </ul>
            <div className="hero-acoes">
              <LinkRastreado className="btn btn-verde" href={mapsRotaUrl} evento="tracar_rota" target="_blank" rel="noopener noreferrer">
                <Icone nome="route" /> Traçar rota
              </LinkRastreado>
              <a className="btn btn-contorno" href={mapsBuscaUrl} target="_blank" rel="noopener noreferrer">
                Abrir no Google Maps
              </a>
            </div>
          </div>
          <MapaGoogle />
        </div>
      </section>

      {/* Para quem produz / visita */}
      <section className="participe" id="participe" aria-label="Participe">
        <div className="participe-coluna participe-produz">
          <Image src="/img/otimizado/feira3.webp" alt="Feirantes na barraca de batata recheada e escondidinho" width={900} height={400} sizes="(max-width: 900px) 100vw, 50vw" />
          <div className="participe-texto">
            <p className="olho">Para quem produz</p>
            <h2>Quer fazer parte da nossa feira?</h2>
            <p>
              Produtor, comerciante, artesão ou cozinheiro de mão cheia: se o seu trabalho combina com a feira, fale
              com a organização para saber como participar.
            </p>
            <a className="btn btn-acento" href={whatsappParticipar} target="_blank" rel="noopener noreferrer">
              <Icone nome="whatsapp" /> Quero participar
            </a>
          </div>
        </div>
        <div className="participe-coluna participe-visita">
          <Image src="/img/otimizado/feira11.webp" alt="Feirantes na barraca de queijo fresco e crochê" width={900} height={400} sizes="(max-width: 900px) 100vw, 50vw" />
          <div className="participe-texto">
            <p className="olho">Para quem visita</p>
            <h2>Apoie quem faz parte do nosso bairro</h2>
            <p>
              Cada compra na feira ajuda diretamente pequenos comerciantes e famílias da nossa comunidade.{" "}
              <strong className="destaque-terracota">Comprar local também é cuidar.</strong>
            </p>
            <Link className="btn btn-verde" href="/feirantes">
              Conheça nossos feirantes
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
