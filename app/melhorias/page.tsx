import type { Metadata } from "next";
import Link from "next/link";
import { Icone, type NomeIcone } from "@/components/Icone";
import { feirantes } from "@/lib/feirantes";

export const metadata: Metadata = {
  title: "O que melhoramos",
  description:
    "Antes e depois do site da Feira da Família: velocidade no celular, acessibilidade, segurança, busca e cadastro das barracas.",
  alternates: { canonical: "/melhorias" },
};

// §4: página para quem não é da área ver o antes × depois.
// Números de docs/medicoes.md. Desempenho e acessibilidade: PageSpeed Insights
// (celular, página inicial). Segurança: os 6 cabeçalhos do next.config.ts, que
// valem na publicação oficial na Vercel (o GitHub Pages de testes não os envia).
const MEDIDORES: { titulo: string; antes: number; depois: number; nota: string }[] = [
  { titulo: "Velocidade no celular", antes: 80, depois: 99, nota: "Nota de desempenho (PageSpeed, de 0 a 100)" },
  { titulo: "Acessibilidade", antes: 96, depois: 97, nota: "Facilidade de uso para todas as pessoas (PageSpeed, de 0 a 100)" },
  {
    titulo: "Proteções de segurança",
    antes: 1,
    depois: 6,
    nota: "Cabeçalhos de segurança presentes, de 6, quando publicado em hospedagem com servidor (Vercel).",
  },
];

const CARTOES: { icone: NomeIcone; titulo: string; antes: string; depois: string; frase: string }[] = [
  {
    icone: "store",
    titulo: "Ícone do site",
    antes: "1,8 MB",
    depois: "2 kB",
    frase: "900 vezes menor: abre na hora, mesmo no 4G fraco.",
  },
  {
    icone: "magnifying-glass",
    titulo: "Busca por barraca",
    antes: "8 de 10",
    depois: "10 de 10",
    frase: "“pastel”, “tambaqui” e “acai” sem acento agora encontram a barraca certa.",
  },
  {
    icone: "xmark",
    titulo: "Páginas com erro 404",
    antes: "2",
    depois: "0",
    frase: "O ícone da aba e o “instalar app” do celular voltaram a funcionar.",
  },
  {
    icone: "calendar-days",
    titulo: "Tempo para a foto principal aparecer",
    antes: "7,6 s",
    depois: "3,7 s",
    frase: "A primeira imagem chega na metade do tempo.",
  },
  {
    icone: "map",
    titulo: "Dados baixados ao abrir a Início",
    antes: "3.355 KiB",
    depois: "638 KiB",
    frase: "Cerca de 5 vezes menos internet gasta no celular.",
  },
  {
    icone: "people-group",
    titulo: "Número de feirantes",
    antes: "22 × 19",
    depois: `${feirantes.length}`,
    frase: "O site falava em 22 feirantes num lugar e 19 em outro. Agora o número é um só.",
  },
  {
    icone: "utensils",
    titulo: "Categoria vazia",
    antes: "1",
    depois: "0",
    frase: "O filtro “Artesanato” não mostrava nenhuma barraca. Só aparecem categorias com barracas.",
  },
  {
    icone: "book-open",
    titulo: "Texto que sumia ao rolar",
    antes: "Sim",
    depois: "Não",
    frase: "No oficial, os textos dependiam de um script para aparecer. Aqui eles aparecem sempre.",
  },
];

const LINHA_DO_TEMPO: { id: string; titulo: string; feito: boolean }[] = [
  { id: "B00", titulo: "Cópia fiel do site, para medir o antes", feito: true },
  { id: "B10", titulo: "Corrigido o “22 × 19 feirantes”", feito: true },
  { id: "B05", titulo: "Ícone leve, favicon e instalar no celular", feito: true },
  { id: "B06", titulo: "Cabeçalhos de segurança", feito: true },
  { id: "B04", titulo: "Página inicial leve no celular", feito: true },
  { id: "B02", titulo: "Busca e filtros corrigidos", feito: true },
  { id: "B14", titulo: "Medição de acessos e QR Codes por barraca", feito: true },
  { id: "B01", titulo: "Kit de coleta para o mutirão", feito: true },
  { id: "B03", titulo: "Endereço, horário e telefone (depende da coordenação)", feito: false },
];

function Medidor({ titulo, antes, depois, nota }: (typeof MEDIDORES)[number]) {
  const maximo = titulo === "Proteções de segurança" ? 6 : 100;
  return (
    <li className="medidor">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle className="medidor-trilho" cx="60" cy="60" r="50" pathLength="1" />
        <circle className="medidor-antes" cx="60" cy="60" r="50" pathLength="1" style={{ ["--v" as string]: antes / maximo }} />
        <circle className="medidor-arco" cx="60" cy="60" r="50" pathLength="1" style={{ ["--v" as string]: depois / maximo }} />
      </svg>
      <p className="medidor-valor">
        <strong data-contar={depois} data-contar-de={antes}>
          {depois}
        </strong>
        <span>antes: {antes}</span>
      </p>
      <h3>{titulo}</h3>
      <p className="medidor-nota">{nota}</p>
      <p className="sr-only">
        Antes {antes}, depois {depois}, de {maximo}.
      </p>
    </li>
  );
}

export default function PaginaMelhorias() {
  return (
    <>
      <section className="section pagina-melhorias" aria-labelledby="melhorias-titulo">
        <div className="container">
          <Link className="link-voltar" href="/">
            <Icone nome="arrow-left" /> Voltar para a página inicial
          </Link>
          <p className="olho">Antes × depois</p>
          <h1 id="melhorias-titulo">O que melhoramos no site da feira</h1>
          <p className="pagina-subtitulo">
            Boa parte do trabalho não aparece na tela: o site ficou mais rápido, mais seguro e mais fácil de usar.
            Aqui estão os números, comparando o site oficial com este protótipo.
          </p>
          <ul className="medidores">
            {MEDIDORES.map((m) => (
              <Medidor key={m.titulo} {...m} />
            ))}
          </ul>
          <p className="melhorias-fonte">
            Notas do PageSpeed Insights no modo celular, página inicial, site oficial × protótipo publicado.
            Segurança: 6 de 6 cabeçalhos quando publicado em hospedagem com servidor (Vercel). Detalhes em <code>docs/medicoes.md</code>.
          </p>
        </div>
      </section>

      <section className="section secao-areia" aria-labelledby="cartoes-titulo">
        <div className="container">
          <p className="olho">Na prática</p>
          <h2 id="cartoes-titulo">O que mudou para quem visita</h2>
          <ul className="melhorias-grid">
            {CARTOES.map((c) => (
              <li key={c.titulo} className="melhoria-cartao">
                <span className="melhoria-icone">
                  <Icone nome={c.icone} />
                </span>
                <h3>{c.titulo}</h3>
                <p className="melhoria-numeros">
                  <span className="melhoria-antes">
                    <small>Antes</small>
                    {c.antes}
                  </span>
                  <Icone nome="arrow-right" />
                  <span className="melhoria-depois">
                    <small>Depois</small>
                    {c.depois}
                  </span>
                </p>
                <p>{c.frase}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="linha-titulo">
        <div className="container">
          <p className="olho">Passo a passo</p>
          <h2 id="linha-titulo">As melhorias, uma por uma</h2>
          <ol className="linha-tempo">
            {LINHA_DO_TEMPO.map((m) => (
              <li key={m.id} className={m.feito ? "is-feito" : "is-pendente"}>
                <span className="linha-marca" aria-hidden="true">
                  {m.feito ? "✓" : "…"}
                </span>
                <span className="linha-id">{m.id}</span>
                <span>{m.titulo}</span>
                <span className="sr-only">{m.feito ? " (feito)" : " (pendente)"}</span>
              </li>
            ))}
          </ol>
          <div className="hero-acoes">
            <Link className="btn btn-verde" href="/feirantes">
              Ver as barracas <Icone nome="arrow-right" />
            </Link>
            <Link className="btn btn-contorno" href="/">
              Voltar ao início
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
