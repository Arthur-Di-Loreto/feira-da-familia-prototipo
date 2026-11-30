# Feira da Família — Protótipo V1 (Etapa 2)

Protótipo do site da **Feira da Família** (Cohab Cristo Rei, Várzea Grande/MT) com as melhorias priorizadas no plano GQM da Etapa 1 — disciplina Métricas em Engenharia de Software, UNIVAG.

- **Antes (site oficial):** https://peifeirafamilia.vercel.app
- **Protótipo fiel (tag `V1-v0-fiel`):** _colar a URL do preview da Vercel_
- **Protótipo melhorado (tag `V1-v1-melhorado`):** _colar a URL de produção da Vercel_

> ⚠️ O grupo não tem acesso ao código nem ao banco do site oficial. Este protótipo é uma **cópia reconstruída** (mesmos textos, fotos, 19 barracas e páginas), publicada em endereço próprio, para medir o efeito de cada melhoria.
>
> A visão geral do repositório está no [README da raiz](../README.md).

## Como rodar

Requer Node.js 20 ou mais novo (testado no 24).

```bash
cd V1
npm install
npm run dev            # http://localhost:3000
npm run build && npm run start   # versão de produção
```

## Como publicar na Vercel

1. vercel.com → **Add New → Project** → importar este repositório.
2. **Root Directory: `V1`** (o código fica nesta pasta, não na raiz). Framework: Next.js (automático). Nenhuma variável secreta é necessária.
3. Opcional: variável `NEXT_PUBLIC_SITE_URL` com a URL final (senão usa a URL de produção da Vercel automaticamente).
4. Depois do primeiro deploy: **Project → Analytics → Enable** (Web Analytics) e fazer **Redeploy**.
5. Versão fiel para o comparativo: na Vercel, abrir o deploy do commit da tag `V1-v0-fiel` (ou criar um branch nela: `git branch v1-fiel V1-v0-fiel && git push origin v1-fiel`, que gera uma URL de preview própria).
6. **Gerar os QR Codes de novo com a URL real:** `npm run qr -- https://<seu-projeto>.vercel.app` (os da pasta `qr/` apontam para a URL provisória `https://feira-da-familia-v1.vercel.app`).

## Como publicar no GitHub Pages

O workflow `.github/workflows/pages.yml` (na raiz do repositório) gera o site estático e publica em **https://arthur-di-loreto.github.io/feira-da-familia-prototipo/** a cada push na `main`. Também pode ser disparado à mão na aba **Actions**.

1. No GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions** (só na primeira vez; o repositório precisa ser público no plano gratuito).
2. Fazer push na `main`.

No GitHub Pages o build usa `GITHUB_PAGES=true` e `NEXT_PUBLIC_BASE_PATH=/feira-da-familia-prototipo`: o site sai como export estático (`out/`), com o prefixo do repositório em todos os caminhos. Para testar localmente: `GITHUB_PAGES=true NEXT_PUBLIC_BASE_PATH=/feira-da-familia-prototipo npx next build`.

> ⚠️ O GitHub Pages não deixa o site enviar cabeçalhos HTTP nem roda o Vercel Analytics. Lá, **B06 (cabeçalhos de segurança) e B14 (analytics) ficam sem efeito**, e as imagens não passam pelo otimizador do Next (as de `public/img/otimizado` já vêm reduzidas). Os QR Codes de `qr/` precisam ser gerados de novo com a URL do Pages: `npm run qr -- https://arthur-di-loreto.github.io/feira-da-familia-prototipo`.

## Melhorias e commits (para medir o efeito de cada uma)

| Ordem | Commit | Item | O que mudou | Como verificar |
|---|---|---|---|---|
| 1 | `a822460` (tag `V1-v0-fiel`) | B00 | Cópia fiel, **com** os problemas do oficial | Comparar com o oficial (seção 8 do prompt) |
| 2 | `4e220db` | B10 | “22 feirantes” → `feirantes.length` (19) no texto e no contador | Início → “Nossa história” |
| 3 | `c0bc1cf` | B05 | `icon.png` 1.817 kB → 2 kB; `/favicon.ico` e `/manifest.json` criados; ícones 32/180/192/512 | `npm run verificar` |
| 4 | `691fd9e` | RF-04 | 404 em português, com “Voltar ao início” e “Ver feirantes” | Abrir `/qualquer-coisa` |
| 5 | `e0e3553` | B06 | CSP, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy, HSTS | securityheaders.com / `npm run verificar` |
| 6 | `14b2a85` | B04 | Ícones em SVG inline (sai o Font Awesome do CDN), banner com 1 foto, sem carrossel/mancha/animação, `next/image` em tudo, fotos reduzidas, mapa do Google sob demanda, mapa das barracas sem JS | PageSpeed / DevTools |
| 7 | `4404be5` | B02 | Busca sem acento em nome, categoria, descrição e cardápio; chips gerados dos dados com contagem; `?q=` e `?cat=`; selo “Em breve” | `/feirantes`, 10 termos |
| 8 | `95ff8f0` | B14 | Vercel Web Analytics + eventos + `?origem=`; 20 QR Codes em `qr/` | `/?origem=qr` no painel |
| 9 | `ce3d25f` | — | Scripts `perfis` e `verificar` | `npm run perfis` |
| 10 | (tag `V1-v1-melhorado`) | B01 | Kit de coleta + documentação | `docs/` |

B03 (endereço/horário/telefone) está **condicional**: o código já usa um único arquivo (`data/feira.ts`) para rodapé, Início, “Traçar rota” e JSON-LD, mas os valores continuam os do oficial (só o bairro) até a coordenação confirmar rua e número.

## Scripts

```bash
npm run verificar -- <url>   # HTTP das rotas padrão, ícone, 6 cabeçalhos, 22×19, categoria vazia, 10 termos
npm run perfis               # perfis completos (M2.1), "Banca N" (M2.2), cardápios vazios (M2.3)
npm run qr -- <url>          # 19 QR Codes + 1 geral, PNG e PDF A6, em qr/ (+ qr/indice.csv)
npm run fichas               # docs/kit-coleta-mutirao.html (fichas imprimíveis)
npm run icones               # ícones leves a partir de assets/icon-original.png
npm run otimizar-imagens     # public/fotos e public/img/original -> public/img/otimizado
npm run extrair-icones       # desenhos SVG dos ícones (Font Awesome Free, CC BY 4.0)
```

## Estrutura

```
app/            páginas (/, /feirantes, /feirantes/[slug]/cardapio, 404), robots, sitemap, manifest, ícones
components/     cabeçalho, rodapé, cartão, modal de perfil, carrinho, mapa, ícones, analytics
data/           feirantes.json (dados coletados do oficial em 29/11/2026) e feira.ts (endereço, horário, contatos)
lib/            regras de dados (isCompleto, WhatsApp), busca, analytics, URL do site
public/         fotos originais (fotos/, img/original/), versões reduzidas (img/otimizado/), ícones
scripts/        gerar-qr, relatorio-perfis, verificar-urls e utilitários
qr/             20 QR Codes (PNG + PDF A6)
docs/           medicoes.md, kit-coleta-mutirao.md/.html
assets/         ícone original do site oficial (fonte para gerar os leves)
```

## Analytics (B14)

- **Vercel Web Analytics**: sem cookies, sem dados pessoais, script servido pelo próprio domínio (`/_vercel/insights`), carregado depois da página ficar interativa.
- Eventos: `ver_cardapio` (barraca), `pedir_whatsapp` (barraca), `tracar_rota`, `clique_instagram`, `busca` (termo, nº de resultados), `filtro_categoria`. Todos levam a propriedade `origem` (`qr`, `instagram`, `whatsapp`, `maps`, `app` ou `direto`).
- **Atenção:** no plano gratuito (Hobby) da Vercel o painel mostra só **visualizações de página**; eventos personalizados exigem o plano Pro. Por isso, uma visita com `?origem=` também é registrada como página **`/_origem/<origem>/...`** (ex.: `/?origem=qr` aparece como `/_origem/qr/`, e o QR da B03 como `/_origem/qr/feirantes/banca-3`). Isso garante a M7.1 mesmo sem Pro.

## Limitações

- **Cópia reconstruída**: não é o site oficial. HTML, CSS e JS foram reescritos a partir do que o site mostra; pequenas diferenças visuais existem e não afetam o conteúdo.
- **Dados**: somente os coletados em 29/11/2026 (`data/feirantes.json`). Nada foi inventado. O oficial muda com frequência — recoletar no dia da medição.
- **Endereço, horário e telefone (B03, condicional)**: o oficial mostra só “Bairro Cohab Cristo Rei, Várzea Grande — Mato Grosso”, sem rua nem número; o “Traçar rota” leva ao bairro. **Pendente** de confirmação pela coordenação (`data/feira.ts`, campos `rua` e `numero`).
- **B01 condicional**: o kit prepara o mutirão de 4/12; os dados novos só entram depois de coletados e autorizados.
- **Fotos dos itens do cardápio**: o oficial mostra fotos em alguns itens; o arquivo de dados coletado não as inclui, então o cardápio do protótipo é só texto (nome + preço).
- **Mensagem do carrinho**: o formato exato da mensagem do oficial não foi coletado; o protótipo monta “item, quantidade, valor e total”.
- **QR Codes**: gerados com URL provisória; gerar de novo após publicar.
- **CSP** usa `'unsafe-inline'` em scripts (necessário para as páginas estáticas do Next sem nonce); não usa `'unsafe-eval'` em produção.
- **Medições preliminares** em `docs/medicoes.md` foram feitas localmente; as oficiais são as do PageSpeed Insights após publicar.

## Pendências (dependem de pessoas de fora do grupo)

- [ ] Rua e número da feira (coordenação) → `data/feira.ts`.
- [ ] Dados das 11 barracas incompletas (mutirão 4/12) → `data/feirantes.json`.
- [ ] Reivindicar o Google Maps da feira (coordenação) — fora do escopo.
- [ ] Publicar, ativar o Analytics e gerar os QR Codes com a URL real.

## Mudanças depois da versão medida (`V1-v1-melhorado`)

Feitas a pedido do grupo, em commits separados, para não misturar com a medição antes × depois:

- **Animações suaves (ease-in)** — só CSS, desligadas com “reduzir movimento”; o texto nunca fica escondido.
- **Ajustes de design**:
  - Em `/feirantes`, as barracas prontas vêm primeiro; as 8 “Banca N” sem cardápio ficam no grupo **“Completando o cadastro”**, no fim.
  - O selo “Em breve” agora marca só quem não tem nome próprio ou cardápio (`precisaCadastro`). B01, B09 e B14, que têm nome, foto e cardápio mas não informaram o responsável, aparecem normalmente (o responsável só não é mostrado). **Isto refina a RF-07**, que pedia o selo também para responsável “A definir”; para voltar à regra original, basta trocar `precisaCadastro` por `!isCompleto`.
  - Barracas sem foto mostram cor e ícone da sua categoria, em vez do mesmo fundo para todas.
  - Fileiras de chips esmaecem na borda enquanto há mais para rolar (ou quebram em linhas, em navegadores sem suporte).
  - Menos espaço vazio entre seções no desktop e margem para o botão flutuante do WhatsApp no celular.

## Sugestões registradas (fidelidade em primeiro lugar)

Fora do escopo desta etapa, deixadas para o backlog:
- Rota direta `/feirantes/banca-N` (RF-03, P1) — hoje os QR usam o modal `/feirantes?perfil=banca-N`.
- Mapa das barracas com nomes que não se sobrepõem em telas pequenas (B11).
- Fotos dos itens do cardápio quando os feirantes enviarem.

## Créditos

Ícones: [Font Awesome Free 6.5.2](https://fontawesome.com) (CC BY 4.0), os mesmos do site oficial. Fotos e textos: site oficial da Feira da Família.

Equipe: Nicolly Mendes Cescon · João Pedro Faccio · João Paulo Kaezer · Thiago Caleb · Arthur Di Loreto — Professora Rosa Odete C. Silva · UNIVAG.
