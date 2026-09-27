# Tomás Valença Fotografia

Versão isolada em `tomas-valenca-impeccable/`, para evitar conflitos com outras tarefas editando a base original.

Landing page conceitual para fotógrafo solo de casamentos em São Paulo. Personagem e imagens fictícios. Desenvolvida em HTML, CSS e JavaScript, sem instalação de dependências. Nenhum preço é exibido.

## Visualizar localmente

Execute `python3 -m http.server 4189 --directory dist` nesta pasta e abra `http://localhost:4189`.

## Conectar o WhatsApp

Edite `dist/config.js` e preencha `whatsappNumber` com um número autorizado, com país e DDD, somente dígitos. Os botões passarão a abrir `wa.me` com uma mensagem preparada para o serviço escolhido. A mensagem exige envio pelo visitante. Sem número, a demonstração revela uma prévia copiável no fim da página. Não há atendimento ou reserva real.

O evento local `photographer:contact` permite uma integração futura de medição de cliques. Nenhum serviço de analytics está conectado. Para medir consultas, é preciso registrar o resultado no atendimento.

## Conteúdo e arquivos

- `dist/`: página e ativos prontos para hospedagem estática.
- `PESQUISA.md`: pesquisa, fontes e decisões editoriais.
- `IMAGENS.md`: prompt do retrato e registro da geração.
- `PROMPTS-PORTFOLIO.txt`: prompts exatos das três fotografias de portfólio, geradas pela ferramenta integrada ImageGen.
- `.openai/hosting.json`: configuração de publicação privada pelo Sites.

Fontes Fraunces e DM Sans são servidas localmente em WOFF2; licenças OFL acompanham os arquivos em `dist/fonts/`. As quatro imagens foram convertidas para WebP para entrega na web e têm sidecars com os prompts exatos registrados pelo Impeccable. Galeria usa diálogo nativo, navegação por setas, Escape, estado de carregamento e recuperação em falha de imagem. FAQ usa `details`/`summary` nativos. Não há formulário, coleta ou armazenamento de dados pessoais.

## Impeccable local

Instalado apenas neste projeto em `.agents/skills/impeccable/`, com hooks locais em `.codex/hooks.json`. O comando solicitado e a recuperação do download oficial, com assinatura verificada, estão documentados em `INSTALACAO-IMPECCABLE.md`, incluindo a lista dos 58 arquivos de instalação. Nenhuma configuração global do Codex foi alterada pela instalação. UI e UX desta etapa foram orientadas somente pelo Impeccable, usando `context`, o playbook `polish`, o craft floor e o detector.

`PRODUCT.md` registra as decisões confirmadas; `DIRECAO-IMPECCABLE.md` delimita o refinamento. Capturas e verificações funcionais estão em `.impeccable/review/`. A página não exibe preços; todos os valores devem ser tratados na conversa.

Antes de usar com um profissional real, substituir personagem, portfólio e texto pela identidade e oferta reais; configurar o WhatsApp; revisar inclusões e condições de contrato; remover identificação de demonstração apenas depois da substituição. O projeto contém `noindex,nofollow` para não apresentar o fotógrafo fictício em buscas.
