// B14 / RF-12: gera os QR Codes das 19 barracas + 1 geral, em PNG e em PDF A6
// (para imprimir), na pasta qr/. Cada QR aponta para o perfil da barraca com
// ?origem=qr, que o analytics registra (RF-13/RF-14).
//
// Uso:  SITE_URL=https://seu-projeto.vercel.app npm run qr
//   ou  npm run qr -- https://seu-projeto.vercel.app
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { PDFDocument } from "pdf-lib";
import QRCode from "qrcode";
import sharp from "sharp";

type Feirante = { slug: string; codigo: string; nome: string };

const PADRAO = "https://feira-da-familia-v1.vercel.app";
const base = (process.argv[2] ?? process.env.SITE_URL ?? PADRAO).replace(/\/$/, "");
if (base === PADRAO) {
  console.warn(`⚠ Usando a URL padrão ${PADRAO}. Depois de publicar, gere de novo com a URL real:`);
  console.warn("  npm run qr -- https://<seu-projeto>.vercel.app\n");
}

const { feirantes } = JSON.parse(await readFile("data/feirantes.json", "utf8")) as { feirantes: Feirante[] };

const VERDE = "#2b3f28";
const escapar = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** PNG 1240×1748 (A6 a 300 dpi): título, QR e nome da barraca embaixo. */
async function gerarPng(url: string, titulo: string, linha2: string): Promise<Buffer> {
  const qrSvg = await QRCode.toString(url, { type: "svg", errorCorrectionLevel: "M", margin: 0, color: { dark: VERDE } });
  const qrPng = await sharp(Buffer.from(qrSvg)).resize(1000, 1000).png().toBuffer();
  const textos = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1240" height="1748">
    <rect width="100%" height="100%" fill="#fffcf6"/>
    <text x="620" y="150" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="64" font-weight="700" fill="${VERDE}">Feira da Família</text>
    <text x="620" y="1395" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="${titulo.length > 26 ? 56 : 72}" font-weight="800" fill="${VERDE}">${escapar(titulo)}</text>
    <text x="620" y="1490" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="44" fill="#6d5a4a">${escapar(linha2)}</text>
    <text x="620" y="1610" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="40" fill="#a24a22">Aponte a câmera do celular</text>
  </svg>`);
  return sharp(textos)
    .composite([{ input: qrPng, left: 120, top: 220 }])
    .png({ compressionLevel: 9 })
    .toBuffer();
}

/** PDF A6 (105 × 148 mm) com o mesmo conteúdo, pronto para imprimir. */
async function gerarPdf(png: Buffer): Promise<Uint8Array> {
  const pdf = await PDFDocument.create();
  const A6: [number, number] = [297.64, 419.53];
  const pagina = pdf.addPage(A6);
  const img = await pdf.embedPng(png);
  pagina.drawImage(img, { x: 0, y: 0, width: A6[0], height: A6[1] });
  pdf.setTitle("QR Code – Feira da Família");
  pdf.setLanguage("pt-BR");
  return pdf.save();
}

await mkdir("qr", { recursive: true });
const itens = [
  { arquivo: "geral", url: `${base}/?origem=qr`, titulo: "Toda sexta, 18h às 23h", linha2: "Cohab Cristo Rei · Várzea Grande" },
  ...feirantes.map((f) => ({
    arquivo: f.slug,
    url: `${base}/feirantes?perfil=${f.slug}&origem=qr`,
    titulo: f.nome,
    linha2: `Barraca ${f.codigo} · veja o cardápio`,
  })),
];

const linhasCsv = ["arquivo,codigo,nome,url"];
for (const it of itens) {
  const png = await gerarPng(it.url, it.titulo, it.linha2);
  await writeFile(`qr/${it.arquivo}.png`, png);
  await writeFile(`qr/${it.arquivo}.pdf`, await gerarPdf(png));
  const f = feirantes.find((x) => x.slug === it.arquivo);
  linhasCsv.push([it.arquivo, f?.codigo ?? "", `"${(f?.nome ?? "Geral").replace(/"/g, '""')}"`, it.url].join(","));
  console.log(`qr/${it.arquivo}.png + .pdf  ->  ${it.url}`);
}
await writeFile("qr/indice.csv", linhasCsv.join("\n") + "\n");
console.log(`\n${itens.length} QR Codes gerados (${feirantes.length} barracas + 1 geral) em qr/.`);
