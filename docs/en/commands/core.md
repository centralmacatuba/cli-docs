# Core and configuration

## Help and version

```sh
cm --help
cm --version
cm -v
cm version
```

The global `--version` option (or `-v`) remains available. The `version` subcommand also prints the installed version.

## Diagnostics

```sh
cm doctor
cm doctor --fix
```

Diagnostics check the Node.js runtime, platform, and local configuration. `doctor --fix` creates the default configuration file only when it is missing; it does not overwrite or attempt to repair existing files.

## Integration inventory

```sh
cm integrations
cm integrations list
cm integrations list --filter <term>
```

The inventory is local: it lists known integrations, access modes, and prerequisites. It is not a real-time availability check.

## Configuration

```sh
cm config path
cm config get <key>
cm config list
cm config list --all-profiles
cm config validate
cm config set <key> <value>
```

`config list` lists the active profile or all profiles. Values of keys whose name indicates a secret (such as `token` or `password`) are masked; masking does not inspect the value, so credentials embedded in other keys (for example, a URL with user and password in `api.baseUrl`) appear in full — review the output before sharing it. `config validate` checks JSON, structure, and persisted profiles without changing the file.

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
cm self-update
```

`self-update` is a shortcut for installing the latest version published on npm, with `--manager npm|pnpm` support.

## Shell completion

```sh
cm completion bash
cm completion zsh
cm completion fish
cm completion powershell
```
