# Medições — antes × depois (Protótipo V1)

Preencher no dia da medição seguindo o protocolo abaixo (seção 10 do prompt da Etapa 2). **Anotar data e hora de cada medição.**

| Versão | URL | Tag / commit |
|---|---|---|
| Antes (site oficial) | https://peifeirafamilia.vercel.app | — |
| Protótipo fiel | _colar URL do preview_ | `V1-v0-fiel` |
| Depois (melhorado) | _colar URL de produção_ | `V1-v1-melhorado` |

## Protocolo

Para **site oficial**, **protótipo fiel** e **protótipo melhorado**:

1. **PageSpeed Insights** (https://pagespeed.web.dev), modo **celular**, páginas `/` e `/feirantes`; **3 execuções**, registrar a **mediana** (Desempenho, Acessibilidade, Boas práticas, SEO, LCP, FCP, CLS, TBT).
2. **DevTools → Network**, celular emulado, “Disable cache” marcado, rolar até o fim: anotar “N requests, X MB transferred”. Anotar também a maior imagem (ordenar por *Size*).
3. **securityheaders.com**: cabeçalhos ausentes (de 6). Complemento: `npm run verificar -- <url>`.
4. Testes de URL: `/robots.txt`, `/sitemap.xml`, `/favicon.ico`, `/manifest.json`, uma URL inexistente → códigos HTTP (`npm run verificar -- <url>` faz isso).
5. Busca: digitar os 10 termos (pastel, yakisoba, pamonha, tambaqui, batata, açaí, lasanha, caldo de cana, sushi, pula-pula) em `/feirantes` → quantos acham a barraca certa.
6. Perfis: `npm run perfis` (M2.1, M2.2, M2.3).
7. Analytics: abrir `<url>/?origem=qr` no celular e conferir no painel da Vercel (Analytics → Pages) a página **`/_origem/qr/`**; tirar print.

> Lembrete: a coordenação mudou o site oficial entre 25/11 e 29/11. **Congelar o “antes” de novo no dia da medição** (prints + `npm run verificar -- https://peifeirafamilia.vercel.app` + `npm run perfis` com dados recoletados).

## Tabela

| Métrica | ID | Antes (oficial) | Protótipo fiel | Depois (melhorado) | Meta Etapa 2 | Atingiu? |
|---|---|---|---|---|---|---|
| Desempenho Início (celular) | M1.1 | 80 | | 99 | ≥ 90 | sim |
| LCP Início | M1.2 | 5,0 s | | 2,6 s | ≤ 3,0 s | sim |
| CLS | M1.3 | | | | ≤ 0,1 | |
| Peso Início (celular) | M1.4 | 6,4 MB | | 3,1 MB de recursos carregados (DevTools, 30/11; oficial 9,3 MB na mesma medição) | ≤ 3,5 MB | sim |
| Requisições Início | M1.5 | 107 | | | ≤ 80 | |
| Peso /feirantes (celular) | M1.6 | 3,1 MB | | | ≤ 1,5 MB | |
| Tamanho do ícone | M1.7 | 1.862 kB | | | ≤ 50 kB | |
| Maior imagem | M1.8 | 260 kB | | | ≤ 150 kB | |
| Termos que acham a barraca | M3.1 | 4 de 10 | | | ≥ 9 de 10 | |
| Categorias vazias | M3.2 | 1 | | | 0 | |
| Categorias diferentes entre seções | M3.3 | | | | 0 | |
| Rotas padrão com 404 | M3.4 | 2 | | 0 (`/favicon.ico`, `/manifest.json` e `/manifest.webmanifest` respondem 200) | 0 | sim |
| Cabeçalhos de segurança ausentes | M5.1 | 5 de 6 | | 0 de 6 na Vercel (publicação oficial) · 5 de 6 no GitHub Pages de testes, que não permite cabeçalhos | ≤ 1 | sim (Vercel) |
| Gravações direto do navegador no banco | M5.2 | 1 (POST 201) | | | 0 | |
| Contradição 22 × 19 | M2.5 | 1 | | | 0 | |
| Perfis completos | M2.1 | 5 de 19 em 25/11 → **8 de 19 em 29/11** (reconfirmar no dia) | | | Condicional | |
| Barracas "Banca N" | M2.2 | 11 em 25/11 → **8 em 29/11** | | | Condicional | |
| Cardápios vazios | M2.3 | 11 em 25/11 → **8 em 29/11** | | | Condicional | |
| Acessibilidade Início (celular) | M6.1 | 96 | | 97 | não piorar | sim |
| Acessos de teste com `?origem=qr` | M7.1 | 0 | | | 1 registrado | |

Data/hora das medições: 30/11/2026 (M1.1, M1.2, M1.4, M3.4, M6.1) · Responsável: ______________________

## Medição de 30/11/2026 (usada na página `/melhorias`)

| Medida | Ferramenta | Oficial | Protótipo melhorado |
|---|---|---|---|
| Desempenho Início | PageSpeed Insights, celular | 80 | 99 |
| Acessibilidade Início | PageSpeed Insights, celular | 96 | 97 |
| LCP Início (tempo até a foto principal) | PageSpeed Insights, celular | 5,0 s | 2,6 s |
| Recursos carregados na Início | DevTools, modo celular | 9,3 MB | 3,1 MB |
| Rotas padrão com 404 | — | 2 | 0 (o ícone da aba voltou a funcionar; `/manifest.json` criado no commit `e959698`, junto do `/manifest.webmanifest`) |

> O “antes” de M1.4 na tabela acima (6,4 MB) foi medido em outro dia e pode ser outra coluna do DevTools (transferido × recursos). Na comparação de 30/11, os dois sites foram medidos da mesma forma: 9,3 MB → 3,1 MB de recursos.

## Observações já registradas (29/11/2026, ~12h, Cuiabá)

Valores **preliminares**, para orientar o grupo; **não substituem** a medição oficial acima (PSI). Foram feitos num notebook com Lighthouse 12 local (celular, throttling simulado) e no build de produção rodando em `localhost`. No mesmo notebook, o site oficial tirou **57** em Desempenho (no PSI ele tira 80), então as notas locais saem bem mais baixas que as do PSI.

| Medida (Lighthouse local, celular) | Oficial | Protótipo melhorado |
|---|---|---|
| Desempenho Início (mediana de 3) | 57 (1 execução) | 81 (69 / 86 / 81) |
| LCP Início | 7,6 s | 3,7 s |
| CLS Início | 0 | 0 |
| Peso Início sem rolar (Lighthouse) | 3.355 KiB | 638 KiB |
| Requisições Início sem rolar | 30 | 29 |
| Desempenho /feirantes | — | 88 |
| Peso /feirantes | — | 429 KiB |
| Maior imagem baixada (Início) | — | 66 kB (foto do banner, 750 px) |
| Acessibilidade Início | 96 | 100 |

Verificação automática (`npm run verificar`), 29/11/2026 12:19:

| Medida | Oficial | Protótipo (localhost) |
|---|---|---|
| Rotas padrão com erro (M3.4) | 2 (`/favicon.ico`, `/manifest.json`) | 0 |
| `icon.png` (M1.7) | 1.817 kB | 2 kB |
| Cabeçalhos ausentes (M5.1) | 5 de 6 | 0 de 6 |
| Menciona 22 feirantes (M2.5) | sim | não |
| Categoria vazia em /feirantes (M3.2) | 1 (Artesanato) | 0 |
| Termos de busca (M3.1) | **8 de 10** testados no navegador em 29/11 (falham “pastel” e “tambaqui”: a busca oficial olha só nome e cardápio e diferencia acentos — “acai” sem acento também falha) | **10 de 10** |

> Atenção para o relatório: a linha de base de M3.1 era 4 de 10 (25/11). Em 29/11 o oficial já acertava 8 de 10, porque a coordenação cadastrou mais cardápios. Registrar as duas datas.

### Sobre “sushi”, “pula-pula” e “caldo de cana”
Os 10 termos existem nos dados reais (descrição ou cardápio). Nenhum item foi inventado para passar no teste:
`sushi` → B17 (cardápio “Sushi tradicional”), `pula-pula` → B19 (descrição e cardápio), `caldo de cana` → B18 (cardápio “Garapa (caldo de cana)”), `pastel` → B08 (só na descrição), `tambaqui` → B04 (só na descrição).
