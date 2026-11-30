// Verifica, num site publicado (ou local), os códigos HTTP das rotas padrão
// (M3.4), os cabeçalhos de segurança (M5.1), a contradição 22 × 19 (M2.5),
// as categorias vazias (M3.2) e os 10 termos de busca (M3.1).
//
// Uso:  npm run verificar -- https://seu-projeto.vercel.app
//       npm run verificar -- https://peifeirafamilia.vercel.app   (o "antes")
//       npm run verificar                                          (localhost:3000)
import { readFile } from "node:fs/promises";
import { buscar, TERMOS_TESTE } from "../lib/busca.ts";

const base = (process.argv[2] ?? process.env.SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
const { feirantes } = JSON.parse(await readFile("data/feirantes.json", "utf8"));

console.log(`Site: ${base}\nData/hora: ${new Date().toLocaleString("pt-BR", { timeZone: "America/Cuiaba" })} (Cuiabá)\n`);

// 1) Rotas padrão
const ROTAS: [string, number][] = [
  ["/", 200],
  ["/feirantes", 200],
  ["/feirantes/banca-1/cardapio", 200],
  ["/robots.txt", 200],
  ["/sitemap.xml", 200],
  ["/favicon.ico", 200],
  ["/manifest.webmanifest", 200],
  ["/pagina-que-nao-existe-123", 404],
];
let rotasErradas = 0;
console.log("== Rotas (M3.4) ==");
for (const [rota, esperado] of ROTAS) {
  const r = await fetch(base + rota, { redirect: "manual" });
  const ok = r.status === esperado;
  if (!ok && esperado === 200) rotasErradas++;
  const tam = Number(r.headers.get("content-length") ?? 0) || (await r.arrayBuffer()).byteLength;
  console.log(`${ok ? "OK " : "XX "} ${String(r.status).padEnd(4)} ${rota.padEnd(32)} ${(tam / 1024).toFixed(1)} kB`);
}
const icone = await fetch(base + "/icon.png");
const tamIcone = (await icone.arrayBuffer()).byteLength;
console.log(`     /icon.png: HTTP ${icone.status}, ${(tamIcone / 1024).toFixed(1)} kB (M1.7, meta ≤ 50 kB)`);
console.log(`Rotas padrão com erro: ${rotasErradas}\n`);

// 2) Cabeçalhos de segurança
console.log("== Cabeçalhos de segurança (M5.1) ==");
const inicio = await fetch(base + "/");
const CABECALHOS = [
  "content-security-policy",
  "x-frame-options",
  "x-content-type-options",
  "referrer-policy",
  "permissions-policy",
  "strict-transport-security",
];
let ausentes = 0;
for (const c of CABECALHOS) {
  const v = inicio.headers.get(c);
  if (!v) ausentes++;
  console.log(`${v ? "OK " : "XX "} ${c.padEnd(27)} ${v ? v.slice(0, 70) : "(ausente)"}`);
}
console.log(`Ausentes: ${ausentes} de ${CABECALHOS.length}\n`);

// 3) Conteúdo: 22 × 19 e categoria vazia
console.log("== Conteúdo ==");
const html = await inicio.text();
const texto = html.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<[^>]+>/g, " ");
const fala22 = /\b22\s+feirantes\b/i.test(texto) || />\s*22\s*<\/dt>/.test(html);
console.log(`${fala22 ? "XX  A Início ainda fala em 22 feirantes" : "OK  Nenhuma menção a 22 feirantes"} (M2.5)`);
const htmlFeirantes = await (await fetch(base + "/feirantes")).text();
const usados = new Set(feirantes.map((f: { categoria: string }) => f.categoria));
const vazias = ["Artesanato"].filter((c) => !usados.has(c) && new RegExp(`>\\s*${c}\\s*<`).test(htmlFeirantes));
console.log(`${vazias.length ? "XX " : "OK "} Categorias vazias em /feirantes: ${vazias.length} ${vazias.join(", ")} (M3.2)`);
console.log("    (observação: no site oficial os chips são montados no navegador; confira também à mão)\n");

// 4) Busca do protótipo (lib/busca.ts) com os 10 termos
console.log("== Busca do protótipo: 10 termos (M3.1) ==");
let acertos = 0;
for (const [termo, esperado] of TERMOS_TESTE) {
  const achou = buscar(feirantes, termo).map((f) => f.codigo);
  const ok = achou.includes(esperado);
  if (ok) acertos++;
  console.log(`${ok ? "OK " : "XX "} ${termo.padEnd(14)} esperado ${esperado}  achou: ${achou.join(", ") || "nada"}`);
}
console.log(`Acertos: ${acertos} de ${TERMOS_TESTE.length}`);
