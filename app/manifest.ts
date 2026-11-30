import type { MetadataRoute } from "next";
import { feira } from "@/data/feira";

// No GitHub Pages o site fica em /<repositório>; os caminhos levam o prefixo.
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${feira.nome} – ${feira.bairro}`,
    short_name: feira.nome,
    description: `Feira comunitária do bairro ${feira.bairro}, em ${feira.cidade} (${feira.estado}). Toda ${feira.horarioCompleto.toLowerCase()}.`,
    lang: "pt-BR",
    start_url: `${base}/?origem=app`,
    scope: `${base}/`,
    display: "standalone",
    background_color: "#fbf4e8",
    theme_color: "#3e5a3a",
    icons: [
      { src: `${base}/icons/icon-192.png`, sizes: "192x192", type: "image/png" },
      { src: `${base}/icons/icon-512.png`, sizes: "512x512", type: "image/png" },
      { src: `${base}/icons/icon-512.png`, sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
