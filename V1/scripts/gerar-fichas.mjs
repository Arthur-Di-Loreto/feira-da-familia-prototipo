// B01: gera docs/kit-coleta-mutirao.html, versão imprimível (A4) do kit de
// coleta, com uma ficha por barraca. Cada ficha mostra o que o site exibe
// hoje (para o feirante confirmar ou corrigir) e linhas em branco.
// Uso: npm run fichas
import { readFile, writeFile } from "node:fs/promises";

const { feirantes, fonte } = JSON.parse(await readFile("data/feirantes.json", "utf8"));
const esc = (t) => String(t ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const generico = (f) => f.nome_e_generico || /^Banca \d+$/i.test(f.nome);
const completo = (f) => !generico(f) && f.responsavel && f.foto_capa_no_site && f.cardapio.length > 0;
const linhas = (n) => Array.from({ length: n }, () => '<div class="linha"></div>').join("");

const ficha = (f) => `
<section class="ficha">
  <header>
    <h2>Ficha de cadastro — ${esc(f.codigo)}</h2>
    <span class="${completo(f) ? "ok" : "pend"}">${completo(f) ? "Perfil completo — só confirmar" : "Cadastro incompleto"}</span>
  </header>
  <table>
    <tr><th>No site hoje</th><td>
      <b>${esc(f.nome)}</b> · ${esc(f.categoria)} · Responsável: ${esc(f.responsavel ?? "a definir")}<br>
      Telefone: ${esc(f.telefones.join(", ") || "não informado")} · Foto: ${f.foto_capa_no_site ? "sim" : "não"} · Cardápio: ${f.cardapio.length ? f.cardapio.length + " itens" : "vazio"}<br>
      <i>${esc(f.descricao)}</i>
    </td></tr>
    <tr><th>Nome da barraca</th><td>${linhas(1)}</td></tr>
    <tr><th>Responsável</th><td>${linhas(1)}</td></tr>
    <tr><th>Telefone / WhatsApp</th><td>(___) _______-_______ &nbsp; ☐ é WhatsApp &nbsp; ☐ aceita pedidos</td></tr>
    <tr><th>Categoria</th><td>☐ Alimentação ☐ Bebidas ☐ Doces ☐ Produtos locais ☐ Brinquedos / Entretenimento ☐ Artesanato ☐ Outra: ______</td></tr>
    <tr><th>Descrição<br><small>até 200 caracteres</small></th><td>${linhas(2)}</td></tr>
    <tr><th>Cardápio<br><small>item — preço</small></th><td>${linhas(7)}</td></tr>
    <tr><th>Pagamento</th><td>☐ Dinheiro ☐ Pix ☐ Débito ☐ Crédito</td></tr>
    <tr><th>Foto</th><td>Arquivo: <b>${esc(f.codigo.toLowerCase())}-</b>_____________________.jpg &nbsp; ☐ horizontal ☐ boa luz</td></tr>
  </table>
  <p class="aut">Autorizo a publicação, no site da Feira da Família e nas redes da feira, do nome da minha barraca, do meu nome/apelido, do telefone informado, do cardápio com preços e da foto tirada hoje. Posso pedir para mudar ou retirar essas informações a qualquer momento, falando com a organização da feira.</p>
  <p class="assin">Nome: ______________________________ &nbsp; Assinatura: ______________________________ &nbsp; Data: ___/___/______</p>
  <p class="rod">Entrevistador(a): __________________ · Fotógrafo(a): __________________</p>
</section>`;

const html = `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Kit de coleta — Mutirão da Feira da Família</title>
<style>
  @page { size: A4; margin: 12mm; }
  body { font: 11pt/1.4 "Segoe UI", Arial, sans-serif; color: #3a2a1f; margin: 0 auto; max-width: 190mm; padding: 16px; }
  h1 { color: #2b3f28; font-size: 18pt; margin: 0 0 4px; }
  .ficha { page-break-after: always; break-after: page; padding-top: 8px; }
  .ficha header { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #2b3f28; margin-bottom: 8px; }
  .ficha h2 { font-size: 14pt; color: #2b3f28; margin: 4px 0; }
  .ok, .pend { font-size: 9pt; padding: 2px 8px; border-radius: 99px; }
  .ok { background: #dce8d2; } .pend { background: #f8e3ae; }
  table { width: 100%; border-collapse: collapse; }
  th, td { border: 1px solid #c9b99f; padding: 6px 8px; vertical-align: top; text-align: left; }
  th { width: 30%; background: #fbf4e8; font-weight: 600; }
  .linha { border-bottom: 1px solid #9a8573; height: 22px; }
  .aut { font-size: 9.5pt; margin: 10px 0 4px; }
  .assin { margin: 16px 0 6px; }
  .rod { font-size: 9pt; color: #6d5a4a; }
  .capa { page-break-after: always; break-after: page; }
  @media screen { .ficha { border-bottom: 1px dashed #c9b99f; padding-bottom: 24px; margin-bottom: 24px; } }
</style>
</head>
<body>
<section class="capa">
  <h1>Kit de coleta — Mutirão da Feira da Família</h1>
  <p>Sexta-feira, 4/12/2026 · chegada 17h30 · ~10 min por barraca · Dados de referência: ${esc(fonte)}.</p>
  <p><b>Regra de ouro:</b> só anotar o que o feirante disser. Sem assinatura, não publicar foto nem telefone.</p>
  <h2>Checklist de foto</h2>
  <p>☐ Celular na horizontal ☐ Lente limpa ☐ Boa luz, sem contraluz ☐ Produto/barraca em destaque ☐ Sem crianças identificáveis ☐ 2–3 fotos ☐ Fotografar o cartaz do cardápio, se houver ☐ Fotografar a ficha preenchida</p>
  <h2>Nome dos arquivos</h2>
  <p><code>b07-nome-da-barraca.jpg</code>, <code>b07-cardapio.jpg</code>, <code>b07-ficha.jpg</code> — minúsculo, sem acento, sem espaço.</p>
  <h2>Controle</h2>
  <table>
    <tr><th>Barraca</th><th>Situação no site</th><th>Feita?</th></tr>
    ${feirantes.map((f) => `<tr><td>${esc(f.codigo)} — ${esc(f.nome)}</td><td>${completo(f) ? "completo (confirmar)" : "incompleto"}</td><td>☐</td></tr>`).join("\n    ")}
  </table>
</section>
${feirantes.map(ficha).join("\n")}
</body>
</html>
`;

await writeFile("docs/kit-coleta-mutirao.html", html);
console.log(`docs/kit-coleta-mutirao.html gerado com ${feirantes.length} fichas.`);
