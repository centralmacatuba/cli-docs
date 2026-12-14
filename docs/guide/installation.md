# Instalação

## Requisitos

- Node.js **22.22.2 ou superior**.
- npm ou pnpm.
- Acesso à internet para instalar o pacote e utilizar integrações remotas.

A CLI é distribuída como `@centralmacatuba/cli` (versão atual: **0.1.1**, publicada em 14/12/2026), com os executáveis `centralmacatuba` e `cm`. O SDK `@centralmacatuba/api` é dependência normal do pacote e é instalado junto — não é preciso instalá-lo separadamente.

## npm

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

## GitHub Packages

O mesmo pacote também é publicado no GitHub Packages. Para instalar por esse canal, configure o registro do escopo `@centralmacatuba` no seu `.npmrc`:

```ini
@centralmacatuba:registry=https://npm.pkg.github.com
```

e instale normalmente com `npm install --global @centralmacatuba/cli`. O npm público é o canal principal; o GitHub Packages é um espelho das mesmas versões.

## Desenvolvimento a partir do código-fonte

Para contribuir ou testar a versão documentada, clone o repositório e faça checkout do commit da versão 0.1.1 na branch `principal`:

```sh
git clone https://github.com/centralmacatuba/cli.git
cd cli
git checkout 387be8142ff150e8681f937ccaedee4432b2327f
corepack enable
corepack prepare pnpm@12.12.1 --activate
pnpm install
pnpm build
node dist/index.js --help
```

O build local não adiciona `cm` ao `PATH`. Para usar os comandos do guia a partir do código-fonte, vincule o executável globalmente:

```sh
pnpm link --global
cm --version
```

ou crie um alias para o arquivo gerado, por exemplo `alias cm="node $(pwd)/dist/index.js"`.
