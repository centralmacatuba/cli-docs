# Mcraft

The Mcraft integration provides read-only access to public network and game-service components.

## Network

```sh
cm mcraft network status
cm mcraft network list
cm mcraft network search <term>
cm mcraft network get <id>
cm mcraft network verify
```

Search supports `--limit`, `--software`, `--available-only`, and `--cursor`. The compatible `network list --q <term>` form remains available.

## Catalogs and realtime services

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

All listed queries are public and read-only; no Mcraft command in this snapshot requires credentials. Mcraft Voice Chat is not exposed by the CLI because it remains an internal service. The CLI does not administer servers or change infrastructure.
