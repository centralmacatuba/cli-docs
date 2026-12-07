# Mcraft

O grupo `mcraft` reúne comandos de consulta dos serviços públicos da plataforma Mcraft.

## Network

```sh
cm mcraft network status
cm mcraft network list
cm mcraft mnetwork-placeholder
```

Para pesquisar proxies, use o filtro `--q` no comando `list`; não existe um subcomando `network search`:

```sh
cm mcraft network list --q <termo>
cm mcraft network list --software <nome>
cm mcraft network list --available-only
cm mcraft network list --limit 20 --cursor <cursor>
cm mcraft network get <id>
cm mcraft network verify
```

A listagem oferece paginação por cursor e filtros por termo, software e disponibilidade.

## Maps e Mods

```sh
cm mcraft maps list
cm mcraft maps search <termo>
cm mcraft maps get <id>
cm mcraft mods list
cm mcraft mods search <termo>
cm mcraft mods get <id>
```

Os catálogos também oferecem filtros e limites conforme a ajuda do subgrupo.

## Signal e P2P

```sh
cm mcraft signal status
cm mcraft signal verify
cm mcraft p2p status
cm mcraft p2p verify
```

Esses comandos verificam a disponibilidade pública dos serviços e dados publicados pelo monitor. Não administram servidores nem alteram infraestrutura.
