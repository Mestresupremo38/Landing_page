# Instalação local do Impeccable

Raiz: `tomas-valenca-impeccable/`.

Comando executado nesta raiz: `npx impeccable install -y --providers=codex --scope=project`.

O download automático retornou HTTP 404. Foram usados temporariamente `IMPECCABLE_BIN` e `IMPECCABLE_BUNDLE_PATH`, somente nesse processo, para apontar aos artefatos oficiais já baixados. O pacote de skills 4.3.1 teve SHA-256 e assinatura Ed25519 verificados; a instalação incluiu o engine 0.1.5.

Confirmados `.agents/skills/impeccable/SKILL.md` e `.codex/hooks.json`. A instalação adicionou 58 arquivos e não modificou arquivos preexistentes nesta raiz. Nenhuma instalação global foi feita. As configurações e skills globais permaneceram iguais no confronto com o snapshot anterior.

A versão foi isolada porque outras tarefas estavam editando `tomas-valenca/`. Um comando executado por engano na pasta pai foi identificado e revertido antes de instalar nesta raiz; as duas pastas criadas por esse comando foram removidas. A instalação anterior em `tomas-valenca/` foi preservada para não interferir nas outras tarefas.

Somente Impeccable orientou a revisão de UI e UX desta versão.

Arquivos adicionados pelo instalador:

- `.agents/skills/impeccable/SKILL.md`
- `.agents/skills/impeccable/agents/impeccable_asset_producer.toml`
- `.agents/skills/impeccable/agents/impeccable_documenter.toml`
- `.agents/skills/impeccable/agents/impeccable_finish_reviewer.toml`
- `.agents/skills/impeccable/agents/impeccable_manual_edit_applier.toml`
- `.agents/skills/impeccable/agents/openai.yaml`
- `.agents/skills/impeccable/reference/adapt.md`
- `.agents/skills/impeccable/reference/adapt.native.md`
- `.agents/skills/impeccable/reference/android.md`
- `.agents/skills/impeccable/reference/animate.md`
- `.agents/skills/impeccable/reference/audit.md`
- `.agents/skills/impeccable/reference/audit.native.md`
- `.agents/skills/impeccable/reference/bolder.md`
- `.agents/skills/impeccable/reference/clarify.md`
- `.agents/skills/impeccable/reference/colorize.md`
- `.agents/skills/impeccable/reference/craft-floor.md`
- `.agents/skills/impeccable/reference/craft.md`
- `.agents/skills/impeccable/reference/critique.md`
- `.agents/skills/impeccable/reference/degraded/asset-producer.md`
- `.agents/skills/impeccable/reference/degraded/documenter.md`
- `.agents/skills/impeccable/reference/degraded/finish-reviewer.md`
- `.agents/skills/impeccable/reference/degraded/manual-edit-applier.md`
- `.agents/skills/impeccable/reference/delight.md`
- `.agents/skills/impeccable/reference/distill.md`
- `.agents/skills/impeccable/reference/doctor.md`
- `.agents/skills/impeccable/reference/document.md`
- `.agents/skills/impeccable/reference/extract.md`
- `.agents/skills/impeccable/reference/harden.md`
- `.agents/skills/impeccable/reference/hooks.md`
- `.agents/skills/impeccable/reference/init.md`
- `.agents/skills/impeccable/reference/ios.md`
- `.agents/skills/impeccable/reference/layout.md`
- `.agents/skills/impeccable/reference/live-setup.md`
- `.agents/skills/impeccable/reference/live.md`
- `.agents/skills/impeccable/reference/new-work.md`
- `.agents/skills/impeccable/reference/onboard.md`
- `.agents/skills/impeccable/reference/operate.md`
- `.agents/skills/impeccable/reference/optimize.md`
- `.agents/skills/impeccable/reference/overdrive.md`
- `.agents/skills/impeccable/reference/polish.md`
- `.agents/skills/impeccable/reference/quieter.md`
- `.agents/skills/impeccable/reference/routing.md`
- `.agents/skills/impeccable/reference/shape.md`
- `.agents/skills/impeccable/reference/typeset.md`
- `.agents/skills/impeccable/reference/visualize.md`
- `.agents/skills/impeccable/scripts/VERSION`
- `.agents/skills/impeccable/scripts/bin/linux-x64/impeccable`
- `.agents/skills/impeccable/scripts/command-metadata.json`
- `.agents/skills/impeccable/scripts/data/font-index-failures.json`
- `.agents/skills/impeccable/scripts/data/font-index.json`
- `.agents/skills/impeccable/scripts/impeccable`
- `.agents/skills/impeccable/scripts/impeccable.cmd`
- `.agents/skills/impeccable/scripts/live-browser-dom.js`
- `.agents/skills/impeccable/scripts/live-browser-ignores.js`
- `.agents/skills/impeccable/scripts/live-browser-session.js`
- `.agents/skills/impeccable/scripts/live-browser.js`
- `.agents/skills/impeccable/scripts/modern-screenshot.umd.js`
- `.codex/hooks.json`

Arquivos do site ajustados nesta versão: `dist/index.html`, `dist/styles.css`, `dist/script.js`. Documentos: `PRODUCT.md`, `DIRECAO-IMPECCABLE.md`, `README.md`, `VALIDACAO.md`, este relatório e seu JSON. Fontes e imagens locais estão em `dist/fonts/` e `dist/images/`.
