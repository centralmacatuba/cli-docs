# Complete command map

This page is generated from the checked-in CLI command manifest.

CLI package version: 0.1.2 (published)

Source snapshot: [principal](https://github.com/centralmacatuba/cli/tree/b82f942dba02624587d546bf10962cab0dfeebc6) at commit `b82f942dba02624587d546bf10962cab0dfeebc6`.

The `centralmacatuba` executable and its `cm` alias expose the same commands.

## Command groups

### API

Public API endpoints and service resources

- `cm api health`
- `cm api health verify`
- `cm api status`
- `cm api endpoints`
- `cm api avisos verify`
- `cm api calendario verify`
- `cm api calendario generate`
- `cm api dominios verify`
- `cm api informacoes search`
- `cm api informacoes verify`
- `cm api jornal search [term]`
- `cm api jornal verify`
- `cm api links search`
- `cm api links verify`
- `cm api mapa search [term]`
- `cm api mapa verify`
- `cm api novidades search`
- `cm api novidades verify`
- `cm api paginas search`
- `cm api paginas verify`
- `cm api redicionador verify`
- `cm api servicos`
- `cm api servicos search [term]`
- `cm api servicos verify`
- `cm api servicos cursos search`
- `cm api servicos cursos verify`
- `cm api servicos docs search`
- `cm api servicos docs verify`
- `cm api servicos jogos search`
- `cm api servicos jogos verify`
- `cm api servicos streaming search`
- `cm api servicos streaming verify`
- `cm api servicos streaming live verify`
- `cm api sos list-alerts`
- `cm api tempo verify`

### API Services (alias)

English alias for the public service catalog

- `cm api services`
- `cm api services list`
- `cm api services search <term>`
- `cm api services export --output <file>`

### CM ID

CLI identity and sign-in session

- `cm id login`
- `cm id whoami`
- `cm id logout`
- `cm id status`
- `cm id verify`

### Language

Set the CLI interface language

- `cm language`
- `cm language set <pt-BR|en>`

### Config

Local configuration and named profiles

- `cm config path`
- `cm config get <key>`
- `cm config list`
- `cm config list --all-profiles`
- `cm config validate`
- `cm config set <key> <value>`

### Doctor

Local runtime and configuration diagnostics

- `cm doctor`
- `cm doctor --fix`

### Integrations

Inventory of known CLI integrations

- `cm integrations`
- `cm integrations --filter <term>`
- `cm integrations list`
- `cm integrations list --filter <term>`

### Status

Aggregated ecosystem service status

- `cm status`
- `cm status [--group <all|core|host|mcraft>] [--filter <term>]`

### HOST

Public HOST status and API health checks

- `cm host status`
- `cm host doctor`
- `cm host api health`

### Monitor

WebSocket Monitor status, history, and incidents

- `cm monitor status`
- `cm monitor services`
- `cm monitor incidents`
- `cm monitor history`
- `cm monitor verify`

### Mcraft Network

Public Minecraft proxy directory

- `cm mcraft network status`
- `cm mcraft network list [--limit <number>] [--q <term>] [--software <name>] [--available-only] [--cursor <cursor>]`
- `cm mcraft network search <term> [--limit <number>] [--software <name>] [--available-only] [--cursor <cursor>]`
- `cm mcraft network get <id>`
- `cm mcraft network verify`

### Mcraft Maps

Public Minecraft map catalog

- `cm mcraft maps list [--limit <number>] [--category <category>] [--tag <tag>]`
- `cm mcraft maps search <term> [--limit <number>]`
- `cm mcraft maps get <id>`
- `cm mcraft maps verify`

### Mcraft Mods

Public Minecraft mod catalog

- `cm mcraft mods list [--limit <number>] [--category <category>] [--tag <tag>]`
- `cm mcraft mods search <term> [--limit <number>]`
- `cm mcraft mods get <id>`
- `cm mcraft mods verify`

### Mcraft Signal

Public Signal service status

- `cm mcraft signal status`
- `cm mcraft signal verify`

### Mcraft P2P

Public peer-to-peer service status

- `cm mcraft p2p status`
- `cm mcraft p2p verify`

### Wiki

Public, read-only Wiki queries

- `cm wiki status`
- `cm wiki search <term>`
- `cm wiki page <title>`
- `cm wiki pages`
- `cm wiki categories`
- `cm wiki verify`

### Forum

Public, read-only Discourse queries

- `cm forum status`
- `cm forum categories`
- `cm forum topics`
- `cm forum search <term>`
- `cm forum topic <id|slug/id>`
- `cm forum verify`

### Completion

Generate shell completion scripts

- `cm completion bash`
- `cm completion zsh`
- `cm completion fish`
- `cm completion powershell`

### Update

CLI update management

- `cm update check`
- `cm update install [--manager npm|pnpm]`

### Self-update

Install the latest CLI version

- `cm self-update [--manager npm|pnpm]`

### Version

Print the installed CLI version

- `cm version`

## Global options

- `--help`
- `-h`
- `--version`
- `-v`
- `--json`
- `--profile <name>`
- `--verbose`
- `--quiet`
- `--no-color`

For exact flags and argument details, run `cm <group> --help` in the installed version.

Manifest refresh note: Manifest checked against the published CLI 0.1.2 (principal branch). Refresh this manifest whenever the documented CLI branch or source commit changes.