# Command reference

The CLI uses the following command shape:

```text
cm <group> <resource> <action> [arguments] [options]
```

Available command groups include `api`, `id`, `language`, `config`, `doctor`, `status`, `host`, `monitor`, `mcraft`, `wiki`, `forum`, `completion`, and `update`.

Common verbs include `status`, `list`, `get`, `search`, and `verify`, but availability depends on the group.

Global options:
- `--help`, `-h`: show contextual help.
- `--version`, `-v`: show the CLI version.
- `--json`: request structured output where supported.
- `--profile <name>`: select a configuration profile.
- `--verbose`: enable detailed diagnostics.
- `--quiet`: reduce non-essential output.
- `--no-color`: disable terminal colors.

Run `cm --help` or `cm <group> --help` to see the exact interface available in your installed version.
