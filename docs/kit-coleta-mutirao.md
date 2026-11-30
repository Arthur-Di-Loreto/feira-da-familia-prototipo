# Kit de coleta de dados — Mutirão da Feira da Família (B01)

> Objetivo: completar o cadastro das barracas no site **com dados reais, ditos e autorizados pelos próprios feirantes**.
> Este kit só **prepara** a coleta. Nenhum dado aqui é inventado.
>
> Versão para imprimir (uma ficha por barraca, já com o que o site mostra hoje): [`kit-coleta-mutirao.html`](kit-coleta-mutirao.html) → abrir no navegador → Imprimir (A4).

## 1. Situação hoje (site oficial, 29/11/2026)

Gerado com `npm run perfis`:

- **8 de 19** perfis completos (nome próprio + responsável + foto + cardápio): B03, B04, B13, B15, B16, B17, B18, B19.
- **8** barracas ainda com nome genérico “Banca N”, sem foto e sem cardápio: B02, B05, B06, B07, B08, B10, B11, B12.
- **3** barracas com nome, foto e cardápio, mas responsável “A definir”: B01, B09, B14.
- **9** barracas sem telefone/WhatsApp: B02, B05, B07, B08, B10, B11, B12, B17, B18.

**Prioridade no mutirão:** 1º as 8 “Banca N”; 2º o responsável de B01, B09 e B14; 3º o WhatsApp de quem ainda não tem.

## 2. Ficha por barraca

Preencher **uma ficha por barraca**, com letra de forma. O que a pessoa não quiser informar fica em branco (não “chutar”).

| Campo | O que anotar | Exemplo de formato |
|---|---|---|
| Código da barraca | Já vem impresso (B01 … B19) | B07 |
| Nome da barraca | Como o feirante quer que apareça no site | “Barraca da ___” |
| Responsável | Nome (ou apelido) que pode aparecer no site | “Dona ___” |
| Telefone / WhatsApp | Com DDD. Marcar se é WhatsApp | (65) 9____-____ |
| Pode receber pedidos pelo WhatsApp? | Sim / Não | |
| Categoria | Alimentação · Bebidas · Doces · Produtos locais · Brinquedos / Entretenimento · Artesanato · Outra: ___ | |
| Descrição | Até **200 caracteres**, nas palavras do feirante | |
| Cardápio | Item + preço. Se o preço varia, escrever “consultar” | Pastel de carne — R$ __,__ |
| Formas de pagamento | Dinheiro · Pix · Débito · Crédito | |
| Foto | 1 foto horizontal da barraca (ver checklist abaixo) | arquivo `b07-nome-da-barraca.jpg` |
| **Autorização de uso de imagem e dados** | Assinatura do responsável (texto abaixo) | |

**Texto da autorização (ler em voz alta antes de assinar):**

> Autorizo a publicação, no site da Feira da Família e nas redes da feira, do nome da minha barraca, do meu nome/apelido, do telefone informado, do cardápio com preços e da foto tirada hoje. Posso pedir para mudar ou retirar essas informações a qualquer momento, falando com a organização da feira.
>
> Nome: ______________________  Assinatura: ______________________  Data: ___/___/______

## 3. Roteiro do mutirão — sexta-feira, 4/12/2026

**Horário sugerido:** chegar às 17h30 (antes da abertura, 18h). Fazer as barracas com menos movimento primeiro; evitar o pico de atendimento.

**Equipe (5 pessoas do grupo):**

| Função | Quem | O que faz |
|---|---|---|
| Coordenação | ________ | Leva as fichas impressas, controla a lista (quem já foi feito), resolve dúvidas com a coordenação da feira |
| Entrevista 1 | ________ | Conversa com o feirante e preenche a ficha |
| Entrevista 2 | ________ | Idem, em outra barraca |
| Fotografia 1 | ________ | Fotografa a barraca e o cardápio (se houver cartaz) |
| Fotografia 2 / conferência | ________ | Confere ficha × fotos e nomeia os arquivos |

**Tempo por barraca:** cerca de **10 minutos** (5 de conversa, 3 de foto, 2 de conferência). Com 2 duplas, as 11 barracas incompletas cabem em ~1 hora.

**Passo a passo em cada barraca:**

1. Apresentar-se (“Somos alunos da UNIVAG ajudando a atualizar o site da feira”).
2. Mostrar no celular como a barraca aparece hoje no site.
3. Preencher a ficha junto com o feirante e **ler de volta** o que foi anotado.
4. Ler a autorização e colher a assinatura. **Sem assinatura, não publicar foto nem telefone.**
5. Tirar as fotos (checklist abaixo).
6. Fotografar também a ficha preenchida (backup).
7. Marcar a barraca como feita na lista da coordenação.

### Checklist de foto

- [ ] Celular na **horizontal**, lente limpa.
- [ ] Boa luz: de frente para a luz da barraca, sem contraluz; sem flash direto na comida.
- [ ] Mostrar a barraca e/ou o produto principal; o feirante só aparece se quiser.
- [ ] Sem crianças identificáveis e sem pessoas de fora ao fundo, salvo autorização.
- [ ] 2 ou 3 fotos por barraca; escolher a melhor depois.
- [ ] Se houver cardápio impresso/cartaz, fotografar de frente e legível.

### Como nomear os arquivos

`<código>-<slug-do-nome>.jpg`, tudo minúsculo, sem acento e sem espaço. Exemplos:

- `b07-barraca-do-ze.jpg`
- `b07-cardapio.jpg`
- `b07-ficha.jpg`

### Como enviar

1. No mesmo dia, cada pessoa envia as fotos para a pasta compartilhada do grupo (subpasta `mutirao-2026-12-04/`), **em qualidade original** (não mandar pelo WhatsApp, que comprime).
2. A coordenação digita as fichas numa planilha com as colunas da tabela da seção 2.
3. Só depois de conferido, os dados entram em `data/feirantes.json` e as fotos em `public/img/original/` (rodar `npm run otimizar-imagens`).
4. Rodar `npm run perfis` para atualizar M2.1, M2.2 e M2.3.

## 4. Mensagem de WhatsApp para os feirantes

Enviar pela organização da feira (ou com a autorização dela), alguns dias antes:

> Olá! Tudo bem? 😊 Aqui é da equipe que está ajudando a atualizar o **site da Feira da Família**.
> Nesta **sexta (4/12)**, a partir das 17h30, vamos passar nas barracas para anotar o **nome da barraca, o cardápio com preços e o WhatsApp para pedidos**, e tirar uma foto bonita da barraca. Leva uns 10 minutinhos.
> Se preferir, pode responder aqui mesmo com essas informações. Obrigado e boa feira!
