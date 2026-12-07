# Quick start

Check the installed CLI:

```sh
cm --version
cm --help
cm doctor
```

Explore the available command groups:

```sh
cm api --help
cm id --help
cm host --help
cm monitor --help
cm mcraft --help
cm wiki --help
cm forum --help
cm completion --help
cm update --help
cm integrations --help
cm integrations --help
```

The `integrations` group lists known integrations, access modes, and prerequisites; it is not a real-time availability check. The installed binary's help output is authoritative.

Use `--json` for machine-readable output where supported:

```sh
cm --json doctor
cm --json status
cm --json monitor status
```

Public commands may work without authentication. For operations that require identity, use CM ID:

```sh
cm id login
cm id whoami
cm id status
cm id logout
```
