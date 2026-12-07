# Referência de comandos

A sintaxe geral segue o padrão:

```text
cm <grupo> <recurso> <ação> [argumentos] [opções]
```

O executável completo é `centralmacatuba`; `cm` é seu alias curto.

## Grupos disponíveis na implementação atual

- `api`: endpoints e serviços da API Central Macatuba.
- `id`: autenticação e sessão CM ID.
- `language`: idioma da interface.
- `config`: configuração local.
- `doctor`: diagnóstico local.
- `status`: visão agregada dos serviços.
- `host`: verificações públicas do HOST.
- `monitor`: WebSocket Monitor.
- `mcraft`: Network, Maps, Mods, Signal e P2P.
- `wiki`: consulta à Wiki pública.
- `forum`: consulta ao Fórum público.
- `completion`: geração de autocompletar para shells.
- `update`: consulta e instalação de atualizações.

## Verbos e ações

A CLI usa ações conforme o domínio, incluindo `status`, `list`, `get`, `search`, `verify`, `set`, `login`, `logout` e `check`. Nem todos os grupos implementam todas as ações. Não há um verbo universal `validate` nesta versão.

## Opções globais

- `--help`, `-h`: exibe ajuda global ou contextual.
- `--version`, `-v`: exibe a versão.
- `--json`: solicita saída estruturada quando suportado.
- `--profile <nome>`: seleciona um perfil.
- `--verbose`: amplia informações de diagnóstico.
- `--quiet`: reduz mensagens não essenciais.
- `--no-color`: desativa cores.

Consulte `cm --help` e `cm <grupo> --help` para conferir argumentos e opções específicos da versão instalada.
