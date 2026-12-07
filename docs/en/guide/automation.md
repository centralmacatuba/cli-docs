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

The global `--json` option is implemented by multiple commands, but response shapes vary by command group. Check contextual help before consuming the output in automation.
