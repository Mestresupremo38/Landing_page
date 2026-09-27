# Validação da página

Realizada em 27/09/2026, no navegador local.

- Apresentação inspecionada em desktop (1440 × 1000), celular (390 × 844) e tablet (768 × 1024); largura de 320 px também verificada.
- Sem rolagem horizontal nessas larguras e com ampliação de texto para 200% em 390 px.
- FAQ abre e fecha com controle nativo.
- Galeria abre, navega por setas e fecha com Escape.
- Prévia de contato aparece inline, inclui o serviço escolhido, data e local, oferece cópia com feedback e retorna ao botão ao fechar.
- Destino configurado verificado com abertura interceptada: URL wa.me e mensagem codificada corretamente, sem abrir conversa nem enviar mensagens.
- Nenhum valor monetário no conteúdo da página.
- Nenhum erro no console durante o fluxo observado.
- Referências locais dos ativos e sintaxe dos scripts verificadas.
- Contraste de azul, grafite e texto secundário sobre fundo principal superior a 4,5:1.
- Fontes locais carregadas; nenhuma chamada ao Google Fonts é necessária durante a visita.
- Falha intencional de imagem da galeria apresenta mensagem de recuperação. O erro induzido não é contado como erro do fluxo normal.
- Quatro imagens WebP com prompts de geração registrados nos sidecars; scanner de procedência do Impeccable encontrou zero imagens sem registro.

## Detector Impeccable

Executado uma vez sobre `dist/index.html` e CSS vinculado. Encontrou quatro avisos:

- `broken-image`: corrigido, fornecendo endereço inicial válido à fotografia ampliada.
- `cramped-padding` na experiência: inspeção do CSS mostra inset lateral responsivo; a análise estática não resolve a expressão `max()` com variáveis. A renderização foi conferida.
- `cramped-padding` no FAQ: a linha superior delimita a lista; cada `summary` tem 1,25 rem de espaço vertical e conteúdo alinhado ao restante da seção. Conferido na renderização.
- `overused-font` (Fraunces): família já presente na identidade da base. Preservada no escopo de refinamento, sem afirmar que o detector aprovou essa escolha.

As verificações funcionais estão em `.impeccable/review/functional-qa.json`. Capturas nomeadas desktop, mobile e tablet, com versões da abertura e dos estados da galeria/contato, acompanham a revisão independente.

O número real de WhatsApp não está configurado; a demonstração apresenta uma prévia. Conversão em consulta não foi medida e depende de tráfego e atendimento reais.

## Revisão independente do Impeccable

A versão isolada recebeu revisão com disposição final `ship`, restrita a três reparos: remoção dos rótulos decorativos, restauração do contato inline com contraste e reposicionamento dentro de `#contato.closing`, e recapturas correspondentes à fonte final. Os três foram pontuados `resolved`. Não representa garantia de conversão nem aprovação de funcionalidades fora do escopo avaliado.
