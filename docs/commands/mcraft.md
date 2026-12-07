# Mcraft

O grupo `mcraft` reúne comandos de consulta dos serviços públicos da plataforma Mcraft.

## Network

```sh
cm mcraft network status
cm mcraft network list
cm mcraft network list --q <termo>
cm mcraft network search <termo>
cm mcraft network search paper-survival --limit 10
cm mcraft network list --software <nome>
cm mcraft network list --available-only
cm mcraft network list --limit 20 --cursor <cursor>
cm mcraft network search paper-survival --software paper --available-only --limit 20
cm mcraft network search paper-survival --software paper --available-only --limit 20
cm mcraft network get <id>
cm mcraft network verify
```

`network search <termo>` usa a pesquisa textual nativa do diretório e aceita `--limit`, `--software`, `--available-only` e `--cursor`. A forma `network list --q <termo>` permanece compatível.

## Maps e Mods

```sh
cm mcraft maps list
cm mcraft maps list --category <categoria> --tag <tag>
cm mcraft maps search <termo>
cm mcraft maps get <id>
cm mcraft maps verify

cm mcraft mods list
cm mcraft mods list --category <categoria> --tag <tag>
cm mcraft mods search <termo>
cm mcraft mods get <id>
cm mcraft mods verify
```

O comando `verify` dos catálogos valida a estrutura e a sintaxe das URLs; não testa a disponibilidade dos recursos remotos.

## Signal e P2P

```sh
cm mcraft signal status
cm mcraft signal verify
cm mcraft p2p status
cm mcraft p2p verify
```

Esses comandos verificam a disponibilidade pública dos serviços e os dados publicados pelo monitor. Não administram servidores nem alteram infraestrutura.
