# Mcraft

A integração Mcraft reúne consultas públicas a serviços de rede e componentes relacionados ao ecossistema de jogos.

## Network

```sh
cm mcraft network status
cm mcraft network list
cm mcraft network search <termo>
cm mcraft network get <id>
cm mcraft network verify
```

A pesquisa aceita `--limit`, `--software`, `--available-only` e `--cursor`. A forma compatível `network list --q <termo>` continua disponível.

## Catálogos e serviços em tempo real

```sh
cm mcraft maps list
cm mcraft maps verify
cm mcraft mods list
cm mcraft mods verify
cm mcraft signal status
cm mcraft signal verify
cm mcraft p2p status
cm mcraft p2p verify
```

Todas as consultas listadas são públicas e somente leitura; nenhum comando Mcraft deste snapshot exige credencial. O Mcraft Voice Chat não é exposto pela CLI, pois permanece um serviço interno. A CLI não administra servidores nem altera infraestrutura.
