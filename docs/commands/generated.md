# Mapa completo de comandos

Esta página é gerada a partir do manifesto de comandos versionado neste repositório.

Versão do pacote CLI: 0.1.0 (unreleased)

Snapshot de origem: [feat/monitor-verify-network-search](https://github.com/centralmacatuba/cli/tree/feat/monitor-verify-network-search) at commit `cec4aee04fe52edacd433fe9976e6a8e7f9f9ce8`.

O executável `centralmacatuba` e seu alias `cm` expõem os mesmos comandos.

## Grupos de comandos

### api

Public API endpoints and resources

- `cm api health`
- `cm api status`
- `cm api services`
- `cm api endpoints`
- `cm api jornal`
- `cm api mapa`
- `cm api calendario`
- `cm api sos`
- `cm api servicos`
- `cm api informacoes`
- `cm api tempo`

### id

CM ID identity and local session

- `cm id login`
- `cm id whoami`
- `cm id logout`
- `cm id status`
- `cm id verify`

### language

Interface language

- `cm language set <pt-BR|en>`

### config

Local configuration and profiles

- `cm config path`
- `cm config get <key>`
- `cm config list [--all-profiles]`
- `cm config validate`
- `cm config set <key> <value>`

### doctor

Local diagnostics

- `cm doctor --fix`

### integrations

Local integration inventory

- `cm integrations list [--filter <term>]`

### status

Aggregated service status

- `cm status [--group <all|core|host|mcraft>] [--filter <term>]`

### host

Public HOST status and API health

- `cm host status`
- `cm host doctor`
- `cm host api health`

### monitor

WebSocket Monitor data and validation

- `cm monitor status`
- `cm monitor services`
- `cm monitor incidents`
- `cm monitor history`
- `cm monitor verify`

### mcraft network

Public proxy directory

- `cm mcraft network status`
- `cm mcraft network list [--q <term>]`
- `cm mcraft network search <term> [--limit] [--software] [--available-only] [--cursor]`
- `cm mcraft network get <id>`
- `cm mcraft network verify`

### mcraft maps / mods

Public catalogs

- `cm mcraft maps / mods list`
- `cm mcraft maps / mods search <term>`
- `cm mcraft maps / mods get <id>`
- `cm mcraft maps / mods verify`

### mcraft signal / p2p

Public realtime service status

- `cm mcraft signal / p2p status`
- `cm mcraft signal / p2p verify`

### wiki

Public read-only Wiki

- `cm wiki status`
- `cm wiki search <term>`
- `cm wiki page <title>`
- `cm wiki pages`
- `cm wiki categories`
- `cm wiki verify`

### forum

Public read-only Discourse forum

- `cm forum status`
- `cm forum categories`
- `cm forum topics`
- `cm forum search <term>`
- `cm forum topic <id|slug/id>`
- `cm forum verify`

### completion

Shell completion generation

- `cm completion bash`
- `cm completion zsh`
- `cm completion fish`
- `cm completion powershell`

### update

CLI update management

- `cm update check`
- `cm update install [--manager npm|pnpm]`

### self-update

Shortcut for update install

- `cm self-update [--manager npm|pnpm]`

### version

Installed CLI version

- `cm version`

## Opções globais

- `--help`
- `-h`
- `--version`
- `-v`
- `--json`
- `--profile <name>`
- `--verbose`
- `--quiet`
- `--no-color`

Para conferir flags e argumentos exatos, execute `cm <grupo> --help` na versão instalada.

Nota de atualização do manifesto: Snapshot reviewed against CLI pull requests #1–#4. Refresh this manifest whenever the documented CLI source changes.
