# Instalação

## Requisitos

- Node.js **22.22.2 ou superior**.
- npm ou pnpm.
- Acesso à internet para instalar o pacote e utilizar integrações remotas.

A CLI é distribuída como `@centralmacatuba/cli`, com os executáveis `centralmacatuba` e `cm`.

## npm

Quando a versão estiver publicada:

```sh
npm install --global @centralmacatuba/cli
```

Verifique a instalação:

```sh
cm --version
cm --help
```

## pnpm

```sh
pnpm add --global @centralmacatuba/cli
```

## Execução sem instalação global

```sh
npx @centralmacatuba/cli --help
```

## Desenvolvimento a partir do código-fonte

```sh
git clone https://github.com/centralmacatuba/cli.git
cd cli
corepack enable
corepack prepare pnpm@12.12.1 --activate
pnpm install
pnpm build
node dist/index.js --help
```

> A distribuição por npm, GitHub Packages e pkg.pr.new depende dos respectivos fluxos de publicação estarem habilitados. Consulte as releases do repositório para identificar os canais disponíveis.
