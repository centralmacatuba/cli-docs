# Installation

## Requirements

- Node.js **22.22.2 or newer**.
- npm or pnpm.
- Internet access to install the package and use remote integrations.

The CLI is distributed as `@centralmacatuba/cli` (current version: **0.1.1**, published on 2026-12-14) and provides the `centralmacatuba` and `cm` executables. The `@centralmacatuba/api` SDK is a regular dependency of the package and is installed with it — you do not need to install it separately.

## npm

```sh
npm install --global @centralmacatuba/cli
```

Verify the installation:

```sh
cm --version
cm --help
```

## pnpm

```sh
pnpm add --global @centralmacatuba/cli
```

## Run without a global install

```sh
npx @centralmacatuba/cli --help
```

## GitHub Packages

The same package is also published to GitHub Packages. To install from that channel, configure the `@centralmacatuba` scope registry in your `.npmrc`:

```ini
@centralmacatuba:registry=https://npm.pkg.github.com
```

then install as usual with `npm install --global @centralmacatuba/cli`. Public npm is the primary channel; GitHub Packages mirrors the same versions.

## Building from source

To contribute or test the documented version, clone the repository and check out the 0.1.1 commit on the `principal` branch:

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

A local build does not add `cm` to your `PATH`. To use the guide's commands from source, link the executable globally:

```sh
pnpm link --global
cm --version
```

or create an alias for the built file, for example `alias cm="node $(pwd)/dist/index.js"`.
