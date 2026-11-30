# Feira da Família — Protótipo melhorado

Protótipo do site da **Feira da Família** (Cohab Cristo Rei, Várzea Grande/MT), feito na **Etapa 2** da 2ª IA da disciplina **Métricas em Engenharia de Software** (UNIVAG, turmas IENS262AA/IENS262NA, professora Rosa Odete C. Silva).

- **Site oficial analisado (o “antes”):** https://peifeirafamilia.vercel.app
- **Protótipo melhorado (o “depois”):** https://arthur-di-loreto.github.io/feira-da-familia-prototipo/
- **Antes × depois dentro do próprio site:** [`/melhorias`](https://arthur-di-loreto.github.io/feira-da-familia-prototipo/melhorias/)

> ⚠️ O grupo não tem acesso ao código nem ao banco do site oficial. Este repositório é uma **cópia reconstruída** (mesmos textos, fotos, 19 barracas e páginas), publicada em endereço próprio, para medir o efeito de cada melhoria. O comparativo declara essa diferença.

## Sumário

- [Objetivo](#objetivo)
- [Como rodar](#como-rodar)
- [Como publicar](#como-publicar)
- [Melhorias no escopo](#melhorias-no-escopo)
- [Metas e medições](#metas-e-medições)
- [Mudanças visuais (depois da versão medida)](#mudanças-visuais-depois-da-versão-medida)
- [Scripts](#scripts)
- [Estrutura do repositório](#estrutura-do-repositório)
- [Analytics (B14)](#analytics-b14)
- [Limitações](#limitações)
- [Pendências](#pendências)
- [Créditos e equipe](#créditos-e-equipe)

## Objetivo

Aplicar as melhorias priorizadas no plano GQM (Etapa 1) e medir de novo, para comparar antes × depois. O ponto de partida (B00) foi uma cópia fiel ao oficial, **com** os problemas dele; as melhorias entraram por cima, uma de cada vez.

## Como rodar

Requer Node.js 20 ou mais novo (testado no 24).

```bash
npm install
npm run dev                      # desenvolvimento: http://localhost:3000
npm run build && npm run start   # versão de produção: http://localhost:3000
```

Para abrir no celular, com o celular no mesmo Wi-Fi do computador, use `http://<IP-do-computador>:3000`. Se não abrir, permita o Node no Firewall do Windows.

> Em `npm run start`, alterações no código só aparecem depois de um novo `npm run build`. Para ver as mudanças na hora, use `npm run dev`.

## Como publicar

### GitHub Pages (publicação atual)

O workflow [`.github/workflows/pages.yml`](.github/workflows/pages.yml) gera o site estático e publica em https://arthur-di-loreto.github.io/feira-da-familia-prototipo/ a cada push na `main`. Também pode ser disparado à mão na aba **Actions**.

1. No GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions** (só na primeira vez; no plano gratuito o repositório precisa ser público).
2. Fazer push na `main`.

O build usa `GITHUB_PAGES=true` e `NEXT_PUBLIC_BASE_PATH=/feira-da-familia-prototipo`: o site sai como export estático (`out/`), com o prefixo do repositório em todos os caminhos. Para testar localmente (PowerShell):

```powershell
$env:GITHUB_PAGES='true'; $env:NEXT_PUBLIC_BASE_PATH='/feira-da-familia-prototipo'; npx next build
```

> ⚠️ O GitHub Pages não deixa o site enviar cabeçalhos HTTP nem roda o Vercel Analytics. Lá, **B06 (cabeçalhos de segurança) e B14 (analytics) ficam sem efeito**, e as imagens não passam pelo otimizador do Next (as de `public/img/otimizado` já vêm reduzidas).

### Vercel (para medir B06 e B14)

1. vercel.com → **Add New → Project** → importar este repositório. O código fica na raiz; o framework (Next.js) é detectado sozinho. Nenhuma variável secreta é necessária.
2. Opcional: variável `NEXT_PUBLIC_SITE_URL` com a URL final (senão é usada a URL de produção da Vercel).
3. Depois do primeiro deploy: **Project → Analytics → Enable** (Web Analytics) e fazer **Redeploy**.
4. Gerar os QR Codes de novo com a URL real (ver [Scripts](#scripts)).

## Melhorias no escopo

| Ordem | ID | Melhoria | O que mudou | Como verificar | Estado |
|---|---|---|---|---|---|
| 0 | B00 | Protótipo fiel publicado | Cópia do oficial, com os mesmos problemas, para medir o “antes” | — | ✅ |
| 1 | B10 | Corrigir “22 × 19 feirantes” | “22 feirantes” virou `feirantes.length` (19) no texto e no contador | Início → “Nossa história” | ✅ |
| 2 | B05 | Ícone leve + `favicon.ico` + `manifest.json` | `icon.png` de 1.817 kB para 2 kB; `/favicon.ico` e `/manifest.json` criados; ícones 32/180/192/512 | `npm run verificar` | ✅ |
| 3 | RF-04 | Página 404 | 404 em português, com “Voltar ao início” e “Ver feirantes” | Abrir `/qualquer-coisa` | ✅ |
| 4 | B06 | Cabeçalhos de segurança | CSP, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy e HSTS (`next.config.ts`) | securityheaders.com / `npm run verificar` | ✅ |
| 5 | B04 | Página inicial leve no celular | Ícones em SVG inline (sai o Font Awesome do CDN), banner com 1 foto, `next/image` em tudo, fotos reduzidas, Google Maps só ao clicar, mapa das barracas sem JavaScript | PageSpeed / DevTools | ✅ |
| 6 | B02 | Busca e filtros corrigidos | Busca sem acento em nome, categoria, descrição e cardápio; chips gerados dos dados, com contagem; `?q=` e `?cat=` na URL; selo “Em breve” | `/feirantes`, 10 termos | ✅ |
| 7 | B14 | Analytics + QR Codes por barraca | Vercel Web Analytics, eventos e `?origem=`; 20 QR Codes em `qr/` | `/?origem=qr` no painel | ✅ |
| 8 | — | Scripts de verificação | `perfis` e `verificar` | `npm run perfis` | ✅ |
| 9 | B01 | Kit de coleta (documento) | Fichas e roteiro para o mutirão | [`docs/`](docs/) | ✅ |
| — | B03 | Endereço, horário e telefone | Um único arquivo (`data/feira.ts`) alimenta rodapé, Início, “Como chegar”, “Traçar rota”, “Abrir no Google Maps”, WhatsApp, selo do banner, manifesto e JSON-LD. Rua e número entram no mesmo arquivo quando a coordenação confirmar | `data/feira.ts` | ✅ |

## Metas e medições

| Métrica | ID | Antes (oficial) | Meta (Etapa 2) |
|---|---|---|---|
| Lighthouse Desempenho, Início (celular) | M1.1 | 80 | ≥ 90 |
| LCP, Início (celular) | M1.2 | 5,0 s | ≤ 3,0 s |
| Peso da Início (celular) | M1.4 / M1.5 | 6,4 MB / 107 req. | ≤ 3,5 MB / ≤ 80 req. |
| Peso de `/feirantes` (celular) | M1.6 | 3,1 MB | ≤ 1,5 MB |
| Ícone (`icon.png`) | M1.7 | 1.862 kB | ≤ 50 kB |
| Busca acha a barraca certa | M3.1 | 4 de 10 | ≥ 9 de 10 |
| Rotas padrão com 404 | M3.4 | 2 | 0 |
| Cabeçalhos de segurança ausentes | M5.1 | 5 de 6 | ≤ 1 |

**Medição preliminar** (29/11/2026, Lighthouse local no modo celular, mesmo notebook para os dois sites):

| Medida | Oficial | Protótipo |
|---|---|---|
| Desempenho Início | 57 | 81 (mediana de 3) |
| LCP Início | 7,6 s | 3,7 s |
| Peso Início sem rolar | 3.355 KiB | 638 KiB |
| Acessibilidade Início | 96 | 100 |
| `icon.png` | 1.817 kB | 2 kB |
| Rotas padrão com erro | 2 | 0 |
| Cabeçalhos ausentes | 5 de 6 | 0 de 6 |
| Termos de busca | 8 de 10 | 10 de 10 |
| Categoria vazia | 1 | 0 |

**PageSpeed Insights** (celular, Início), site oficial × protótipo publicado: Desempenho **80 → 99**, Acessibilidade **96 → 97**. Segurança: quando publicado em hospedagem com servidor (Vercel, a publicação oficial), 6 de 6 cabeçalhos. O GitHub Pages, usado só para testes, não deixa enviar cabeçalhos e fica com 1 de 6.

O roteiro completo, a tabela oficial (PageSpeed Insights, 3 execuções, mediana) e as observações estão em [`docs/medicoes.md`](docs/medicoes.md).

> ⚠️ As mudanças visuais da próxima seção entraram **depois** dessa medição. Antes de entregar, é preciso medir de novo (meta: Desempenho ≥ 90 e CLS = 0). Se o desempenho cair, a primeira coisa a desligar é o zoom lento da foto do banner (`.hero-moldura img { animation: ken-burns … }` em `app/globals.css`).

## Mudanças visuais (depois da versão medida)

Feitas para que a melhoria também apareça na tela, sem perder desempenho. Não fazem parte da medição antes × depois acima.

**Regras seguidas:** só `transform` e `opacity` são animados em loop; nada muda o tamanho do layout (CLS = 0); a foto do banner (o LCP) não anima a opacidade; nenhuma biblioteca de animação; tudo fica parado para quem liga “reduzir movimento” no sistema.

- **Entradas ao rolar em todos os navegadores** (`components/Revelar.tsx`): `IntersectionObserver` no lugar do `animation-timeline: view()`, que só funcionava no Chrome e no Edge. Easing ease-out e cartões entrando em sequência (80 ms entre um e outro). O texto nunca depende de JavaScript para aparecer: o conteúdo só é escondido depois que o script carrega, e o que já está na tela fica visível.
- **Banner:**
  - varal de bandeirinhas balançando (`components/Bandeirinhas.tsx`);
  - zoom lento na foto;
  - sublinhado de pincel que se desenha em “Feira!”;
  - selo do dia no horário de Cuiabá (`components/SeloFeira.tsx`): “Faltam X dias para sexta”, “Hoje tem feira!” e “Aberto agora”, com ponto pulsando.
- **Números:**
  - os números de “Nossa história” sobem até o valor quando aparecem;
  - em `/feirantes`, a barra **“Cadastros completos: 8 de 19”** mostra a métrica M2.1 dentro do site.
- **Cartões:**
  - sobem e dão zoom na foto no hover;
  - as barracas “Em breve” ganharam listras em movimento e o aviso “Estamos montando esta barraca. Passe lá na sexta!”.
- **Acabamento:**
  - cabeçalho com sombra ao rolar e destaque da seção atual no menu;
  - seta dos botões que anda no hover e brilho no botão principal;
  - WhatsApp com um pulinho a cada 8 s e balão “Fale com a gente!” só na primeira visita;
  - bandeirinhas no rodapé;
  - 404 com o texto “Essa barraca não existe… mas a feira sim!”.
- **Página [`/melhorias`](app/melhorias/page.tsx):** antes × depois para quem não é da área, com medidores, cartões e a linha do tempo das melhorias. Tem link no rodapé (“Veja o que melhoramos”).
- **Mapa das barracas** (`components/MapaFeira.tsx`):
  - virou uma grade CSS de 4 colunas, com o corredor da “Entrada” e o “Você está aqui” em linhas próprias. Cabe inteiro no celular, sem rolar para o lado, e nada fica por cima das barracas;
  - o filtro não faz mais a página pular ao clicar;
  - “Entrada” e “Você está aqui” ganharam um anel pulsando.
- **Ajustes de design anteriores:**
  - Em `/feirantes`, as barracas prontas vêm primeiro; as 8 “Banca N” sem cardápio ficam no grupo **“Completando o cadastro”**, no fim.
  - O selo “Em breve” marca só quem não tem nome próprio ou cardápio (`precisaCadastro`). B01, B09 e B14, que têm nome, foto e cardápio mas não informaram o responsável, aparecem normalmente. **Isso refina a RF-07**, que pedia o selo também para responsável “A definir”; para voltar à regra original, basta trocar `precisaCadastro` por `!isCompleto`.
  - Barracas sem foto mostram a cor e o ícone da categoria.
  - Fileiras de chips esmaecem na borda enquanto há mais para rolar.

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

> Os QR Codes atuais de `qr/` apontam para a URL provisória `https://feira-da-familia-v1.vercel.app`. Antes de imprimir, gere de novo com a URL publicada, por exemplo: `npm run qr -- https://arthur-di-loreto.github.io/feira-da-familia-prototipo`.

## Estrutura do repositório

```
app/            páginas (/, /feirantes, /feirantes/[slug]/cardapio, /melhorias, 404),
                robots, sitemap, manifest, ícones e o CSS global (globals.css)
components/     cabeçalho, rodapé, cartão, modal de perfil, carrinho, mapa, ícones,
                analytics e os efeitos visuais (Revelar, Bandeirinhas, SeloFeira, BalaoWhatsapp)
data/           feirantes.json (dados coletados do oficial em 29/11/2026) e feira.ts (endereço, horário, contatos)
lib/            regras de dados (isCompleto, precisaCadastro, WhatsApp), busca, analytics, URL do site
public/         fotos originais (fotos/, img/original/), versões reduzidas (img/otimizado/), ícones
scripts/        gerar-qr, relatorio-perfis, verificar-urls e utilitários
qr/             20 QR Codes (PNG + PDF A6) e indice.csv
docs/           medicoes.md, kit-coleta-mutirao.md/.html
assets/         ícone original do site oficial (fonte para gerar os leves)
feirantes.json  cópia dos dados das 19 barracas coletados do site oficial em 29/11/2026
.github/        workflow de publicação no GitHub Pages
```

## Analytics (B14)

- **Vercel Web Analytics**: sem cookies e sem dados pessoais. O script é servido pelo próprio domínio (`/_vercel/insights`) e carregado depois de a página ficar interativa.
- **Eventos:**
  - `ver_cardapio` e `pedir_whatsapp`, com a barraca;
  - `tracar_rota` e `clique_instagram`;
  - `busca`, com o termo e o nº de resultados;
  - `filtro_categoria`.

  Todos levam a propriedade `origem` (`qr`, `instagram`, `whatsapp`, `maps`, `app` ou `direto`).
- **Atenção:** no plano gratuito (Hobby) da Vercel, o painel mostra só **visualizações de página**; eventos personalizados exigem o plano Pro. Por isso, uma visita com `?origem=` também é registrada como a página **`/_origem/<origem>/...`**. Por exemplo, `/?origem=qr` aparece como `/_origem/qr/`, e o QR da B03 como `/_origem/qr/feirantes/banca-3`. Isso garante a M7.1 mesmo sem o Pro.
- No GitHub Pages o analytics não roda (ver [Como publicar](#como-publicar)).

## Limitações

- **Cópia reconstruída:** não é o site oficial. HTML, CSS e JS foram reescritos a partir do que o site mostra. Há pequenas diferenças visuais, que não afetam o conteúdo.
- **Dados:** somente os coletados em 29/11/2026 (`data/feirantes.json`). Nada foi inventado. O oficial muda com frequência, então é preciso recoletar no dia da medição.
- **Endereço, horário e telefone (B03, condicional):** o oficial mostra só “Bairro Cohab Cristo Rei, Várzea Grande — Mato Grosso”, sem rua nem número, e o “Traçar rota” leva ao bairro. Pendente de confirmação pela coordenação (`data/feira.ts`, campos `rua` e `numero`).
- **B01 condicional:** o kit prepara o mutirão de 4/12/2026; os dados novos só entram depois de coletados e autorizados.
- **Fotos dos itens do cardápio:** o oficial mostra fotos em alguns itens, mas o arquivo de dados coletado não as inclui. No protótipo, o cardápio é só texto (nome e preço).
- **Mensagem do carrinho:** o formato exato da mensagem do oficial não foi coletado; o protótipo monta item, quantidade, valor e total.
- **CSP:** usa `'unsafe-inline'` em scripts (necessário para as páginas estáticas do Next sem nonce); não usa `'unsafe-eval'` em produção.
- **Medições:** as de [`docs/medicoes.md`](docs/medicoes.md) são preliminares e locais. As oficiais são as do PageSpeed Insights, depois de publicar.

## Pendências

Dependem de pessoas de fora do grupo, ou ficam para depois da entrega:

- [ ] Medir de novo depois das mudanças visuais (PageSpeed, 3 execuções, mediana; conferir CLS = 0).
- [ ] Rua e número da feira (coordenação) → `data/feira.ts`.
- [ ] Dados das 8 barracas incompletas (mutirão de 4/12/2026) → `data/feirantes.json`.
- [ ] Publicar na Vercel, ativar o Analytics e gerar os QR Codes com a URL real.
- [ ] Reivindicar a ficha da feira no Google Maps (coordenação). Fora do escopo.

**Backlog (fora do escopo desta etapa):**

- Rota direta `/feirantes/banca-N` (RF-03). Hoje os QR Codes usam o modal `/feirantes?perfil=banca-N`.
- Fotos dos itens do cardápio, quando os feirantes enviarem.
- “Modo noite” automático na sexta à noite, galeria com lightbox e slider de prints antes × depois na página `/melhorias`.

## Créditos e equipe

Ícones: [Font Awesome Free 6.5.2](https://fontawesome.com) (CC BY 4.0), os mesmos do site oficial. Fotos e textos: site oficial da Feira da Família.

**Equipe:** Nicolly Mendes Cescon · João Pedro Faccio · João Paulo Kaezer · Thiago Caleb · Arthur Di Loreto

**Professora:** Rosa Odete C. Silva · UNIVAG — Centro Universitário de Várzea Grande
