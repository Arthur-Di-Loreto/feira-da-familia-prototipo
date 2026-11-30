# Feira da Família — Protótipo melhorado

Protótipo do site da **Feira da Família** (Cohab Cristo Rei, Várzea Grande/MT), feito na **Etapa 2** da 2ª IA da disciplina **Métricas em Engenharia de Software** (UNIVAG, turmas IENS262AA/IENS262NA, professora Rosa Odete C. Silva).

- **Site oficial analisado (o “antes”):** https://peifeirafamilia.vercel.app
- **Protótipo fiel, sem melhorias (tag `V1-v0-fiel`):** _colar a URL do preview da Vercel_
- **Protótipo melhorado (tag `V1-v1-melhorado`):** _colar a URL de produção da Vercel_
- **Protótipo no GitHub Pages:** https://arthur-di-loreto.github.io/feira-da-familia-prototipo/

> ⚠️ O grupo não tem acesso ao código nem ao banco do site oficial. Este repositório é uma **cópia reconstruída**, usada para medir o efeito das melhorias. O comparativo declara essa diferença.

## Objetivo

Aplicar as melhorias priorizadas no plano GQM (Etapa 1) e medir de novo, para comparar antes × depois.

## Estrutura do repositório

```
V1/              o protótipo (Next.js): código, scripts, QR Codes e documentação
feirantes.json   dados das 19 barracas coletados do site oficial em 29/11/2026
```

Os detalhes do protótipo (commits de cada melhoria, scripts, analytics, limitações e pendências) estão em [`V1/README.md`](V1/README.md).

## Como rodar

Requer Node.js 20 ou mais novo.

```bash
cd V1
npm install
npm run dev                      # http://localhost:3000
npm run build && npm run start   # versão de produção
```

Publicação:
- **GitHub Pages:** automática a cada push na `main` (passo a passo em [`V1/README.md`](V1/README.md#como-publicar-no-github-pages)). Lá os cabeçalhos de segurança (B06) e o analytics (B14) não funcionam.
- **Vercel:** importar o repositório com **Root Directory: `V1`** (passo a passo em [`V1/README.md`](V1/README.md#como-publicar-na-vercel)).

## Melhorias no escopo

| ID | Melhoria | Estado |
|---|---|---|
| B00 | Protótipo fiel publicado | ✅ |
| B10 | Corrigir “22 × 19 feirantes” | ✅ |
| B05 | Ícone leve + `favicon.ico` + `manifest.json` | ✅ |
| B06 | Cabeçalhos de segurança | ✅ |
| B04 | Página inicial leve no celular | ✅ |
| B02 | Busca e filtros corrigidos | ✅ |
| B14 | Analytics + QR Codes por barraca | ✅ |
| B01 | Kit de coleta (documento) | ✅ |
| B03 | Endereço/horário/telefone | ⏳ condicional |

## Metas (Etapa 2)

| Métrica | Antes | Meta |
|---|---|---|
| Lighthouse Desempenho, Início (celular) | 80 | ≥ 90 |
| LCP, Início (celular) | 5,0 s | ≤ 3,0 s |
| Peso da Início (celular) | 6,4 MB / 107 req. | ≤ 3,5 MB / ≤ 80 req. |
| Peso de `/feirantes` (celular) | 3,1 MB | ≤ 1,5 MB |
| Ícone (`icon.png`) | 1.862 kB | ≤ 50 kB |
| Busca acha a barraca certa | 4 de 10 | ≥ 9 de 10 |
| Rotas padrão com 404 | 2 | 0 |
| Cabeçalhos de segurança ausentes | 5 de 6 | ≤ 1 |

Os valores medidos ficam em [`V1/docs/medicoes.md`](V1/docs/medicoes.md).

## Documentação

- [`V1/README.md`](V1/README.md) — protótipo: melhorias, commits, scripts, limitações
- [`V1/docs/medicoes.md`](V1/docs/medicoes.md) — roteiro e tabela de medições
- [`V1/docs/kit-coleta-mutirao.md`](V1/docs/kit-coleta-mutirao.md) — kit de coleta do mutirão (B01)

## Limitações

- Protótipo = cópia reconstruída, não o site oficial.
- Dados reais das barracas dependem dos feirantes (mutirão na sexta, 4/12/2026); nada é inventado.
- Endereço, horário, telefone e Google Maps dependem da coordenação (B03 condicional).

## Equipe

Nicolly Mendes Cescon · João Pedro Faccio · João Paulo Kaezer · Thiago Caleb · Arthur Di Loreto

Professora: Rosa Odete C. Silva · UNIVAG — Centro Universitário de Várzea Grande
