# Core and configuration

## Help and version

```sh
cm --help
cm --version
cm -v
```

There is no `cm version` subcommand. Use `--version` or `-v`.

## Diagnostics

```sh
cm doctor
```

The diagnostic checks the Node.js runtime, platform, and local configuration. The current implementation does not provide `doctor --fix`.

## Configuration

```sh
cm config path
cm config get <key>
cm config set <key> <value>
```

The current implementation does not provide `config list` or `config validate`.

## Language

```sh
cm language
cm language set pt-BR
cm language set en
```

## Updates

```sh
cm update check
cm update install
```

`update check` checks the version published on npm. `update install` installs the latest version using npm or pnpm.

## Shell completion

```sh
cm completion bash
cm completion zsh
cm completion fish
cm completion powershell
```
