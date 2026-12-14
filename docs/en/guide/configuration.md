# Configuration

The CLI provides local configuration and profiles.

## Available commands

```sh
cm config --help
cm config path
cm config get <key>
cm config set <key> <value>
cm config list
cm config list --all-profiles
cm config validate
```

- `config list` lists the active profile or all profiles; values of keys whose name indicates a secret are masked (masking does not inspect the value — review the output before sharing).
- `config validate` checks the persisted JSON, structure, and profiles without changing the file.

Use only keys documented by the CLI. Avoid storing tokens, passwords, or API keys in ordinary configuration.

## Language

Brazilian Portuguese is the default language. English is also available:

```sh
cm language
cm language set pt-BR
cm language set en
```

## Profiles

The global `--profile <name>` option selects the profile used by commands that read configuration:

```sh
cm --profile production config list
```

The example uses `config list` because it reads the selected profile (`config path` only prints the shared file path). Profiles are created by writing values with `cm --profile <name> config set <key> <value>`. Check `cm config --help` and the installed version's help before automating configuration changes.
