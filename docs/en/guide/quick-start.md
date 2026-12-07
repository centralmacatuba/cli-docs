# Quick start

Check the installed CLI:

```sh
cm --version
cm --help
cm doctor
```

Explore command groups:

```sh
cm integrations
cm api --help
cm mcraft --help
cm monitor --help
```

Use `--json` for machine-readable output where supported:

```sh
cm --json doctor
cm --json integrations
```

Public commands may work without authentication. Private operations require a CM ID session:

```sh
cm id login
cm id whoami
```

The installed binary's help output is authoritative for supported commands and options.
