# Quick start

## 1. Check the installation

```sh
cm --version
cm --help
```

The `cm` and `centralmacatuba` executables invoke the same CLI.

## 2. Run local diagnostics

```sh
cm doctor
cm doctor --fix
```

Diagnostics check the Node.js runtime, platform, and local configuration path/state. `doctor --fix` creates the default configuration only when the file does not exist.

## 3. Explore the available command groups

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
```

The `integrations` group lists known integrations, access modes, and prerequisites; it is not a real-time availability check.

## 4. Structured output

The global `--json` option is available for commands that implement JSON output:

```sh
cm --json doctor
cm --json status
cm --json monitor status
```

## 5. Authentication

Public queries may work without authentication. For operations that require identity, use CM ID:

```sh
cm id login
cm id whoami
cm id status
cm id logout
```

See [CM ID](/en/integrations/cm-id) and [security](/en/security/credentials).
