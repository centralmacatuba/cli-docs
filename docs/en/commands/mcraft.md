# Mcraft

The `mcraft` group provides read-only access to public Mcraft services.

## Network

```sh
cm mcraft network status
cm mcraft network list
cm mcraft network list --q <term>
cm mcraft network search <term>
cm mcraft network search paper-survival --limit 10
cm mcraft network list --software <name>
cm mcraft network list --available-only
cm mcraft network list --limit 20 --cursor <cursor>
cm mcraft network search paper-survival --software paper --available-only --limit 20
cm mcraft network search paper-survival --software paper --available-only --limit 20
cm mcraft network get <id>
cm mcraft network verify
```

`network search <term>` uses the directory's native text-search endpoint and supports `--limit`, `--software`, `--available-only`, and `--cursor`. The compatible `network list --q <term>` form remains available.

## Maps and Mods

```sh
cm mcraft maps list
cm mcraft maps list --category <category> --tag <tag>
cm mcraft maps search <term>
cm mcraft maps get <id>
cm mcraft maps verify

cm mcraft mods list
cm mcraft mods list --category <category> --tag <tag>
cm mcraft mods search <term>
cm mcraft mods get <id>
cm mcraft mods verify
```

Catalog `verify` validates structure and URL syntax; it does not test remote resource availability.

## Signal and P2P

```sh
cm mcraft signal status
cm mcraft signal verify
cm mcraft p2p status
cm mcraft p2p verify
```

These commands check public service availability and monitor-published data. They do not administer servers or change infrastructure.
