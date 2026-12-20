# API and identity

## API

> **SDK:** the `cm api` commands use the official [`@centralmacatuba/api`](https://www.npmjs.com/package/@centralmacatuba/api) package (0.1.1, pinned to the exact version), published on npm as a regular CLI dependency — installing the CLI alone is enough; you do not need to install the SDK separately.

The CLI registers API commands from the operations exposed by its API adapter. Confirm the available commands with `cm api --help`.

### Health and services

```sh
cm api health
cm api health verify
cm api status
cm api endpoints
cm api services
cm api services list
cm api services search <term>
cm api services export --output <file>
```

### Resources

| Resource | Actions |
| --- | --- |
| `avisos` | `verify` |
| `calendario` | `verify`, `generate` |
| `dominios` | `verify` |
| `informacoes` | `search`, `verify` |
| `jornal` | `search`, `verify` |
| `links` | `search`, `verify` |
| `mapa` | `search`, `verify` |
| `novidades` | `search`, `verify` |
| `paginas` | `search`, `verify` |
| `redicionador` | `verify` |
| `servicos` | `search`, `verify` |
| `servicos cursos` | `search`, `verify` |
| `servicos docs` | `search`, `verify` |
| `servicos jogos` | `search`, `verify` |
| `servicos streaming` | `search`, `verify` |
| `servicos streaming live` | `verify` |
| `sos` | `list-alerts` |
| `tempo` | `verify` |

Examples:

```sh
cm api jornal search Macatuba
cm api mapa search praça
cm api informacoes search --param q=atendimento
cm api servicos cursos search --param q=programação
cm api calendario generate --year 2026 --format pdf
cm api calendario generate --year 2026 --format pdf --return url
cm api sos list-alerts --notifications-granted
```

> **SOS is not an emergency service:** `cm api sos list-alerts` only lists public alerts from the Central Macatuba SOS module; it does not receive emergency calls or dispatch responders. In an emergency in Brazil, call **190** (Police), **193** (Fire Department), or **192** (SAMU ambulance).

Depending on the command, operations may accept `--param <key=value>` and `--output <file>`. Calendar generation also accepts `--year`, `--format`, and `--return blob|url`: the `blob` default saves the file (`pdf`/`png`); `--return url` returns the `{ano, formato, url}` JSON with the file's public R2 URL and is not accepted with `--format json`.

## CM ID

```sh
cm id login
cm id whoami
cm id status
cm id verify
cm id logout
```

Authentication uses CM ID through OAuth 2.0 Device Authorization and OIDC discovery. CM ID login provides identity and a CLI session, but it does not grant access to the private API or enable administrative commands. The public API does not validate CM ID tokens.
