// B04: reduz as fotos baixadas do site oficial.
// - fotos da feira (public/fotos)        -> no máx. 1200 px no maior lado, WebP q75
// - capas das barracas (public/img/original) -> no máx. 600 px no maior lado, WebP q75
// Saída em public/img/otimizado/. Uso: npm run otimizar-imagens
import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SAIDA = "public/img/otimizado";
const LOTES = [
  { pasta: "public/fotos", largura: 1200 },
  { pasta: "public/img/original", largura: 600 },
];

await mkdir(SAIDA, { recursive: true });
let antes = 0;
let depois = 0;
for (const { pasta, largura } of LOTES) {
  for (const arq of (await readdir(pasta)).filter((a) => /\.(webp|jpe?g|png)$/i.test(a))) {
    const origem = path.join(pasta, arq);
    const destino = path.join(SAIDA, arq.replace(/\.\w+$/, ".webp"));
    const info = await sharp(origem)
      .rotate()
      .resize({ width: largura, height: largura, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 75, effort: 6 })
      .toFile(destino);
    const tamOrig = (await stat(origem)).size;
    antes += tamOrig;
    depois += info.size;
    console.log(`${arq.padEnd(26)} ${(tamOrig / 1024).toFixed(0).padStart(4)} kB -> ${(info.size / 1024).toFixed(0).padStart(4)} kB (${info.width}×${info.height})`);
  }
}
console.log(`Total: ${(antes / 1024).toFixed(0)} kB -> ${(depois / 1024).toFixed(0)} kB`);
