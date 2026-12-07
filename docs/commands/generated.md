# Mapa completo de comandos

Esta página é gerada a partir do manifesto de comandos versionado neste repositório.

Versão do pacote CLI: 0.1.0 (unreleased)

Snapshot de origem: [feat/monitor-verify-network-search](https://github.com/centralmacatuba/cli/tree/cec4aee04fe52edacd433fe9976e6a8e7f9f9ce8) at commit `cec4aee04fe52edacd433fe9976e6a8e7f9f9ce8`.

O executável `centralmacatuba` e seu alias `cm` expõem os mesmos comandos.

## Grupos de comandos

### API

Recursos públicos e operações da API

- `cm api health`
- `cm api health verify`
- `cm api status`
- `cm api endpoints`
- `cm api avisos verify`
- `cm api calendario verify`
- `cm api calendario generate`
- `cm api dominios verify`
- `cm api informacoes search [term]`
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
- `cm api servicos search`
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

Alias em inglês para o catálogo de serviços

- `cm api services`
- `cm api services list`
- `cm api services search <term>`
- `cm api services export --output <file>`

### CM ID

Identidade e sessão local

- `cm id login`
- `cm id whoami`
- `cm id logout`
- `cm id status`
- `cm id verify`

### Language

Idioma da interface

- `cm language`
- `cm language set <pt-BR|en>`

### Config

Configuração local e perfis

- `cm config path`
- `cm config get <key>`
- `cm config list`
- `cm config list --all-profiles`
- `cm config validate`
- `cm config set <key> <value>`

### Doctor

Diagnóstico local

- `cm doctor`
- `cm doctor --fix`

### Integrations

Inventário local de integrações

- `cm integrations`
- `cm integrations --filter <term>`
- `cm integrations list`
- `cm integrations list --filter <term>`

### Status

Estado agregado dos serviços

- `cm status`
- `cm status [--group <all|core|host|mcraft>] [--filter <term>]`

### HOST

Estado público do HOST e saúde da API

- `cm host status`
- `cm host doctor`
- `cm host api health`

### Monitor

Dados e validação do WebSocket Monitor

- `cm monitor status`
- `cm monitor services`
- `cm monitor incidents`
- `cm monitor history`
- `cm monitor verify`

### Mcraft Network

Diretório público de proxies

- `cm mcraft network status`
- `cm mcraft network list [--limit <number>] [--q <term>] [--software <name>] [--available-only] [--cursor <cursor>]`
- `cm mcraft network search <term> [--limit <number>] [--software <name>] [--available-only] [--cursor <cursor>]`
- `cm mcraft network get <id>`
- `cm mcraft network verify`

### Mcraft Maps

Catálogo público de mapas

- `cm mcraft maps list [--limit <number>] [--category <category>] [--tag <tag>]`
- `cm mcraft maps search <term> [--limit <number>]`
- `cm mcraft maps get <id>`
- `cm mcraft maps verify`

### Mcraft Mods

Catálogo público de mods

- `cm mcraft mods list [--limit <number>] [--category <category>] [--tag <tag>]`
- `cm mcraft mods search <term> [--limit <number>]`
- `cm mcraft mods get <id>`
- `cm mcraft mods verify`

### Mcraft Signal

Estado do serviço público Signal

- `cm mcraft signal status`
- `cm mcraft signal verify`

### Mcraft P2P

Estado dos serviços públicos P2P

- `cm mcraft p2p status`
- `cm mcraft p2p verify`

### Wiki

Wiki pública somente leitura

- `cm wiki status`
- `cm wiki search <term>`
- `cm wiki page <title>`
- `cm wiki pages`
- `cm wiki categories`
- `cm wiki verify`

### Forum

Fórum Discourse público somente leitura

- `cm forum status`
- `cm forum categories`
- `cm forum topics`
- `cm forum search <term>`
- `cm forum topic <id|slug/id>`
- `cm forum verify`

### Completion

Geração de autocompletar para shells

- `cm completion bash`
- `cm completion zsh`
- `cm completion fish`
- `cm completion powershell`

### Update

Gerenciamento de atualizações da CLI

- `cm update check`
- `cm update install [--manager npm|pnpm]`

### Self-update

Atalho para instalar a versão mais recente

- `cm self-update [--manager npm|pnpm]`

### Version

Versão instalada da CLI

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

Nota de atualização do manifesto: Snapshot revisado contra as PRs #1–#4 da CLI. Atualize este manifesto sempre que a origem documentada mudar.