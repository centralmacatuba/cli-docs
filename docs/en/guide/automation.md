# Automation

The CLI can be used in scripts, jobs, and CI pipelines.

## Best practices

- Prefer `--json` for machine-readable output.
- Treat non-zero exit codes as failures.
- Set the profile/environment explicitly when applicable.
- Never print tokens or commit secrets.
- Avoid depending on human-readable messages, colors, or terminal formatting.

## Examples

```sh
cm --json doctor
cm --json status
cm --json monitor status
cm --json mcraft network search survival --limit 10
```

The global `--json` option is implemented by multiple commands, but response shapes vary by command group — contextual help (`--help`) describes commands and options, not JSON fields. Example fields in version 0.1.1:

- `cm --json status`: `group`, `overall` (aggregated state), `services` (per-service state list), and `sources`.
- `cm --json doctor`: `cli`, `node` (`version`, `supported`), `platform`, `architecture`, and `config` (`path`, `exists`, `valid`, `issues`, `fixed`).
- `cm --json version`: `name` and `version`. `cm --json language`: `language` and `supported`.

For other commands, run once with `--json` and inspect the installed version's output before depending on its fields in automation.
