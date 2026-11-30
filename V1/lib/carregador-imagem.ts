// GitHub Pages: sem otimizador de imagens. As fotos já vêm reduzidas
// (public/img/otimizado); só falta o prefixo do repositório na URL.
// O ?w= não muda o arquivo, mas é exigido pelo next/image.
export default function carregadorImagem({ src, width }: { src: string; width: number }) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return `${src.startsWith("/") ? base : ""}${src}?w=${width}`;
}
