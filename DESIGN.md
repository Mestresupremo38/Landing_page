---
name: "Tomás Valença Fotografia"
description: "Fotografia documental, natural e acolhedora em um projeto conceitual."
colors:
  paper: "#f6f7f5"
  white: "#fff"
  slate: "#344e5b"
  ink: "#1d2529"
  muted: "#566269"
  stone: "#ddd8d0"
  line: "#d9dddc"
  wash: "#e9eef0"
  on-slate: "#e1e8eb"
  focus: "#627b88"
  control-line: "#8fa3ad"
typography:
  display:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "clamp(3.6rem, 5.7vw, 6rem)"
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: "-.025em"
  headline:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "clamp(2.5rem, 4.15vw, 4.4rem)"
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: "-.025em"
  title:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "1.65rem"
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: "-.025em"
  body:
    fontFamily: "DM Sans, Arial, sans-serif"
    fontSize: "1rem"
    lineHeight: 1.65
  label:
    fontFamily: "DM Sans, Arial, sans-serif"
    fontSize: ".9375rem"
    fontWeight: 500
    lineHeight: 1.4
  note:
    fontFamily: "DM Sans, Arial, sans-serif"
    fontSize: ".8125rem"
    lineHeight: 1.65
rounded:
  contact-pill: "100px"
spacing:
  space-section: "clamp(4rem, 7vw, 7rem)"
  page-inset: "clamp(1.35rem, 6vw, 6.75rem)"
  content-gap: "1rem"
  reading-gap: "1.5rem"
  group-gap: "2rem"
  heading-gap: "3rem"
components:
  button-primary:
    backgroundColor: "{colors.slate}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    padding: "1rem 1.35rem"
  button-light:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.slate}"
    typography: "{typography.label}"
    padding: "1rem 1.35rem"
  button-text:
    textColor: "{colors.slate}"
    padding: ".75rem 0"
  message-field:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    padding: "1rem"
    width: "100%"
  floating-contact:
    backgroundColor: "{colors.slate}"
    textColor: "{colors.white}"
    rounded: "{rounded.contact-pill}"
    padding: ".8rem 1.15rem"
  navigation:
    textColor: "{colors.ink}"
  service-container:
    textColor: "{colors.ink}"
  faq-disclosure:
    textColor: "{colors.ink}"
    padding: "1.25rem 0"
---

# Design System: Tomás Valença Fotografia

## Overview

**Creative North Star: "O olhar documental, natural e acolhedor"**

Fotografias lideram uma identidade pessoal, calma e próxima. O branco mineral abre espaço para as imagens; o azul ardósia articula títulos e ações, enquanto a serifada expressiva mantém o caráter humano. Esta documentação registra a base construída e a direção já aprovada, sem criar uma nova identidade.

A composição combina respiro generoso, proporções assimétricas e controles diretos. Fotografias e retrato são demonstrativos; sua identificação permanece legível. A interface usa fontes locais e transições breves nos controles, sem entradas que escondam conteúdo.

**Key Characteristics:**

- Fotografias sem molduras ornamentais.
- Fraunces expressiva com DM Sans legível.
- Superfícies minerais, divisórias finas e ações em ardósia.
- Composição assimétrica que se reorganiza no celular.

## Colors

Uma paleta mineral e contida acompanha a fotografia sem competir com ela. Os valores normativos estão no frontmatter; os nomes preservam as propriedades existentes no CSS.

### Primary
- **Azul ardósia** (`slate`): ações principais, ênfases em itálico, números de etapas e seção de contato.
- **Ardósia de foco** (`focus`): contorno de navegação por teclado.

### Neutral
- **Branco mineral** (`paper`): fundo da página, botão claro e campo de mensagem.
- **Branco** (`white`): texto sobre ardósia e superfície da ajuda de salto.
- **Grafite** (`ink`): títulos, texto de maior hierarquia e fundo da ampliação fotográfica.
- **Cinza profundo** (`muted`): parágrafos, notas e legendas secundárias.
- **Pedra** (`stone`): fundo de reserva da fotografia principal.
- **Divisória mineral** (`line`): separação de FAQ, rodapé e grupos.
- **Lavagem azul** (`wash`): superfície ampla do atendimento.
- **Branco azulado** (`on-slate`): parágrafos sobre ardósia e legendas da ampliação.
- **Linha de controle** (`control-line`): borda do campo, separador do painel e controles da ampliação; valor literal recorrente no CSS.

**The Slate Action Rule.** Ardósia concentra as ações principais e as ênfases tipográficas; preservar o branco mineral como base de leitura.

## Typography

**Display Font:** Fraunces, com Georgia e serif como alternativas.
**Body Font:** DM Sans, com Arial e sans-serif como alternativas.

**Character:** títulos orgânicos e pessoais com leitura discreta e direta. O itálico faz parte da frase, frequentemente em ardósia; não é um terceiro papel tipográfico.

### Hierarchy
- **Display:** título principal; escala normativa no frontmatter. Em até 1100px usa `clamp(3.4rem,6vw,4.7rem)`; em até 760px usa `clamp(2.65rem,10.6vw,4.6rem)` e entrelinha (1.08).
- **Headline:** títulos de seção; no celular usa `clamp(2.4rem,10vw,3.4rem)`. O encerramento tem escala contextual maior: `clamp(3.1rem,6vw,6rem)` no desktop e `clamp(2.8rem,11vw,4rem)` no celular.
- **Title:** subtítulos do atendimento e etapas. Serviços usam (2.1rem), reduzidos a (1.85rem) no intermediário; essa exceção não substitui o subtítulo base.
- **Body:** parágrafos, com larguras de leitura locais entre (340px) e (440px). A descrição inicial tem limite de (390px), chegando a (420px) no celular.
- **Label:** botões principais; navegação usa o mesmo tamanho, mas herda peso normal. Botões de texto têm entrelinha (1.5).
- **Note:** avisos de demonstração, observações e metadados.

**The Two Voices Rule.** Fraunces conduz títulos; DM Sans conduz leitura, navegação e controles. Itálico participa do título, sem criar um rótulo decorativo adicional.

## Layout

O eixo de conteúdo tem limite de (1440px); cabeçalho e composição inicial chegam a (1600px). O espaço vertical e o recuo horizontal usam os tokens fluidos do frontmatter. No celular, as seções usam (4rem) verticalmente e (6%) horizontalmente.

O primeiro bloco divide texto e imagem em (43% / 57%), passando para (46% / 54%) no intermediário. A galeria usa (1.3fr / 1fr / 1fr), intervalo de (1.4rem) e deslocamentos verticais locais. No celular vira duas colunas com intervalo de (1rem), imagem principal ocupando ambas. Serviços e etapas usam três colunas; apresentação pessoal, atendimento e FAQ usam pares de colunas. Esses grupos se empilham em até (760px).

A navegação móvel permanece visível, ocupa uma linha própria e permite quebra. O cabeçalho não é fixo. A ação flutuante respeita a área segura do dispositivo. As mudanças observadas são (1100px), (760px) e (1600px); não há grade de doze colunas ou escala global adicional.

## Elevation & Depth

A base é plana: lavagens tonais e divisórias definem grupos, com fotografias sem sombras. A legenda inicial usa gradiente localizado sobre a imagem. A ampliação fotográfica usa grafite e backdrop escuro para separar contexto e conteúdo. Apenas a ação flutuante recebe sombra ambiente.

### Shadow Vocabulary
- **Contato flutuante** (`box-shadow: 0 3px 16px #1d252926`): separa a ação fixa do conteúdo que passa por baixo.

**The Photo First Rule.** Deixar as imagens definirem a composição, com cortes proporcionais e legendas úteis; não adicionar molduras ornamentais.

## Shapes

Fotografias, campos, botões principais e grupos editoriais têm cantos retos no artefato. O CSS não estabelece token global de raio zero. A ação flutuante é a exceção explícita, em cápsula, com o raio normativo `contact-pill`. Divisórias são finas (1px); fotografias não têm molduras ornamentais.

Imagens da galeria usam proporções (3:4) e (4:5) no desktop. A imagem principal da galeria muda para (4:3) no celular; o retrato muda de (4:5) para (4:4.4). A ampliação usa `object-fit: contain` para mostrar a fotografia inteira.

## Components

### Buttons

Diretos e contidos, com ícones SVG de traço consistente.
- **Primary:** ardósia com texto branco; padding e tipografia normativos no frontmatter, altura mínima (52px), intervalo interno (1.25rem).
- **Light:** branco mineral com texto ardósia sobre o fundo escuro.
- **Text:** fundo transparente, divisória inferior em ardósia e altura mínima (48px); o serviço prepara sua própria mensagem.
- **Header:** mesma família visual, com altura mínima (44px) e padding local de (.8rem 1.1rem).
- **States:** foco com contorno (3px), afastado (5px); pressão escala para (.97), com duração (100ms). A transição base dura (160ms). Desabilitado usa opacidade (.55) e cursor de espera. O código não define mudança visual no hover; não se inventa variante normativa para ela.

### Cards / Containers

Grupos editoriais abertos, sem caixa elevada. Serviços começam com linha de ardósia (1px), respiro superior (1.75rem) e ação ancorada ao fim do conteúdo. O atendimento usa `wash`, separadores e largura contida de texto. Não há componente de card com raio e sombra combinados.

### Inputs / Fields

A mensagem preparada aparece em textarea editável, largura total, fundo mineral e texto grafite. Borda de linha de controle (1px), padding normativo e entrelinha (1.6). Redimensionamento vertical e foco visível são preservados. Não existem campos de cadastro ou estados de erro de validação a documentar.

### Navigation

Links textuais com altura mínima (44px), intervalo de (2rem) no desktop e (1rem) no intermediário. No celular o tamanho passa a (.875rem), com quebra de linha. A borda inferior está transparente por padrão; nenhum estado ativo ou hover está implementado. A marca usa Fraunces e descriptor DM Sans; a caixa alta do descriptor faz parte da identidade, não é padrão para rótulos de seção.

### FAQ

Disclosures nativos, separados por divisórias. A pergunta em DM Sans tem peso (500), padding vertical (1.25rem) e altura mínima (56px). O ícone de adição gira (45deg) ao abrir, com transição de (180ms). O conteúdo permanece no fluxo da página.

### Fotografia ampliada

Dialog nativo com legenda, contador real, estado de carregamento e erro. Imagem limitada a (68dvh); controles têm (44px). Fechamento por Escape e botão, navegação por setas, sem transição de entrada. A demonstração contém três fotografias, não uma coleção implícita maior.

### Contato da demonstração

O serviço monta texto com data e local. Sem número configurado, revela uma prévia editável no encerramento em ardósia, com ação de copiar; um número válido abre o destino do WhatsApp. O clique não confirma reunião nem reserva. O painel inline tem largura máxima de (620px), separador superior e retorno de foco ao fechar.

## Do's and Don'ts

### Do:

- Do preservar os contrastes de texto e o foco visível nos controles.
- Do manter os títulos em Fraunces e o conteúdo funcional em DM Sans, servidas localmente.
- Do reorganizar colunas e navegação para celular e manter a seleção fotográfica legível.
- Do identificar imagens de IA e personagem fictício na demonstração.

### Don't:

- Don't inventar avaliações, prêmios, clientes ou quantidades de trabalhos.
- Don't acrescentar rótulos decorativos acima dos títulos.
- Don't usar molduras ornamentais nas fotografias ou animações que atrasem o acesso ao conteúdo.
- Don't apresentar preço público ou tratar o clique de contato como reserva confirmada nesta página.

Limites do registro: extração estática de `dist/styles.css`, `dist/index.html` e `dist/script.js`, com compromissos de `PRODUCT.md` e direção aprovada. Não houve novo teste visual ou de interação nesta passagem. As rampas tonais do sidecar são prévias geradas em OKLCH para o painel, não tokens adicionais usados pelo site. `slate-hover` está declarado, mas não usado pelo CSS; essa declaração e a ausência de feedback visual no hover não são canonizadas nem reparadas aqui.
