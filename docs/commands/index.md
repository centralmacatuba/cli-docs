# Referência de comandos

A sintaxe geral segue o padrão:

```text
cm <grupo> <recurso> <ação> [argumentos] [opções]
```

O executável completo é `centralmacatuba`; `cm` é seu alias curto.

## Grupos disponíveis na implementação documentada

- `api`: endpoints e serviços da API Central Macatuba.
- `id`: autenticação e sessão CM ID.
- `language`: idioma da interface.
- `config`: configuração local, listagem e validação de perfis.
- `doctor`: diagnóstico local e criação segura de configuração ausente.
- `integrations`: inventário local das integrações conhecidas.
- `status`: visão agregada dos serviços.
- `host`: verificações públicas do HOST.
- `monitor`: WebSocket Monitor e verificação dos documentos publicados.
- `mcraft`: Network, Maps, Mods, Signal e P2P.
- `wiki`: consulta à Wiki pública.
- `forum`: consulta ao Fórum público.
- `completion`: geração de autocompletar para shells.
- `update` e `self-update`: consulta e instalação de atualizações.
- `version`: versão instalada.

## Verbos e ações

A CLI usa ações conforme o domínio, incluindo `status`, `list`, `get`, `search`, `verify`, `validate`, `set`, `login`, `logout` e `check`. Nem todos os grupos implementam todas as ações. `--version` e `-v` continuam disponíveis como opções globais.

## Opções globais

- `--help`, `-h`: exibe ajuda global ou contextual.
- `--version`, `-v`: exibe a versão.
- `--json`: solicita saída estruturada quando suportado.
- `--profile <nome>`: seleciona um perfil.
- `--verbose`: amplia informações de diagnóstico.
- `--quiet`: reduz mensagens não essenciais.
- `--no-color`: desativa cores.

Consulte `cm --help` e `cm <grupo> --help` para conferir argumentos e opções específicos da versão instalada.
