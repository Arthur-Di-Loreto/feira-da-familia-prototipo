// Ícones como SVG inline (B04). Mesmos desenhos do Font Awesome usado no site
// oficial, mas sem baixar o CSS e as fontes do CDN.
import { ICONES } from "./icones-svg";

export type NomeIcone = keyof typeof ICONES;

export function Icone({ nome, className = "" }: { nome: NomeIcone; className?: string }) {
  const [largura, altura, caminho] = ICONES[nome];
  return (
    <svg
      className={`icone${nome === "arrow-right" ? " icone-seta" : ""} ${className}`.trim()}
      viewBox={`0 0 ${largura} ${altura}`}
      width={`${(largura / altura).toFixed(3)}em`}
      height="1em"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d={caminho} />
    </svg>
  );
}
