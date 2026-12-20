# Central Macatuba - CLI — Documentação

Documentação oficial, bilíngue (pt-BR e inglês), da **Central Macatuba - CLI** (`@centralmacatuba/cli`), construída com [VitePress](https://vitepress.dev/) e publicada via GitHub Pages em **https://cli.centralmacatuba.qzz.io**.

- **CLI:** https://github.com/centralmacatuba/cli — pacote [`@centralmacatuba/cli`](https://www.npmjs.com/package/@centralmacatuba/cli) no npm (e espelho no GitHub Packages)
- **SDK:** [`@centralmacatuba/api`](https://www.npmjs.com/package/@centralmacatuba/api), dependência normal da CLI
- **Versão documentada:** 0.1.3 (publicada em 19/12/2026; veja `docs/releases.md`)

A Central Macatuba é um projeto independente, desenvolvido pelo Desenvolvedor EE (DevEE), sem vínculo com a Prefeitura Municipal de Macatuba. O módulo SOS não é serviço de emergência: em emergência, ligue 190, 193 ou 192.

## Como rodar

Requisitos: Node.js 22.22.2 ou superior e pnpm 12.12.1 (via Corepack).

```sh
corepack enable
corepack prepare pnpm@12.12.1 --activate
pnpm install --frozen-lockfile
pnpm docs:dev       # servidor de desenvolvimento
pnpm docs:build     # gera a referência de comandos e builda o site
pnpm docs:preview   # pré-visualiza o build
pnpm check          # validação + typecheck + testes dos scripts + build
pnpm docs:links     # verifica links externos (requer rede)
```

## Estrutura

- `docs/` — conteúdo em pt-BR (raiz) e inglês (`docs/en/`): guia, referência de comandos, integrações, segurança, suporte e histórico de versões.
- `docs/commands/manifest.json` — manifesto versionado dos grupos/comandos da CLI; `scripts/generate-command-reference.mjs` gera `docs/commands/generated.md` e `docs/en/commands/generated.md` a partir dele. Atualize o manifesto (versão, branch e commit de referência) sempre que a CLI documentada mudar.
- `docs/.vitepress/` — configuração e tema do VitePress (identidade vermelha, preta e branca).
- `docs/public/CNAME` — domínio personalizado `cli.centralmacatuba.qzz.io`.
- `scripts/` — geração da referência, validação do conteúdo, verificador de links com proteção contra destinos privados/reservados e testes (`node --test`).

## Publicação

O workflow de documentação builda em pull requests e publica no GitHub Pages a partir da branch `principal`, com o domínio `cli.centralmacatuba.qzz.io`. O pacote deste repositório é privado (`@centralmacatuba/cli-docs`) e não é publicado no npm.
