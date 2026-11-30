// B05: gera os ícones leves a partir do ícone original do site oficial
// (assets/icon-original.png, 1254×1254, ~1,8 MB).
// Uso: npm run icones
import { mkdir, writeFile } from "node:fs/promises";
import sharp from "sharp";

const ORIGEM = "assets/icon-original.png";
const png = (tam) =>
  sharp(ORIGEM).resize(tam, tam).png({ compressionLevel: 9, palette: true, quality: 90 }).toBuffer();

/** favicon.ico com imagens PNG embutidas (16, 32 e 48 px). */
async function gerarIco(tamanhos) {
  const imagens = await Promise.all(tamanhos.map(png));
  const cabecalho = Buffer.alloc(6);
  cabecalho.writeUInt16LE(0, 0);
  cabecalho.writeUInt16LE(1, 2);
  cabecalho.writeUInt16LE(imagens.length, 4);
  let deslocamento = 6 + 16 * imagens.length;
  const entradas = imagens.map((img, i) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(tamanhos[i] % 256, 0);
    e.writeUInt8(tamanhos[i] % 256, 1);
    e.writeUInt16LE(1, 4); // planos
    e.writeUInt16LE(32, 6); // bits por pixel
    e.writeUInt32LE(img.length, 8);
    e.writeUInt32LE(deslocamento, 12);
    deslocamento += img.length;
    return e;
  });
  return Buffer.concat([cabecalho, ...entradas, ...imagens]);
}

await mkdir("public/icons", { recursive: true });
const saidas = {
  "app/icon.png": await png(32),
  "app/apple-icon.png": await png(180),
  "public/icons/icon-192.png": await png(192),
  "public/icons/icon-512.png": await png(512),
  "app/favicon.ico": await gerarIco([16, 32, 48]),
};
for (const [arquivo, buf] of Object.entries(saidas)) {
  await writeFile(arquivo, buf);
  console.log(`${arquivo.padEnd(28)} ${(buf.length / 1024).toFixed(1)} kB`);
}
