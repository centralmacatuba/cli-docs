# Installation

## Requirements
- Node.js **22.22.2 or newer**.
- npm or pnpm.

The package is `@centralmacatuba/cli` and provides `centralmacatuba` and `cm` executables.

## npm
When a release is published:

```sh
npm install --global @centralmacatuba/cli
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

The npm registry is the configured stable distribution target. Preview builds may be available through pkg.pr.new when its repository workflow is enabled. GitHub Packages is not currently declared as a package publishing registry.
