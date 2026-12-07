# API and identity

## API

> **SDK requirement:** in the documented snapshot, `@centralmacatuba/api` has not yet been published to npm. The `cm api` commands require the package to be installed in the same environment as the CLI. Contact the maintainers for the approved distribution channel; no public installation is available yet.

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
cm api sos list-alerts --notifications-granted
```

Depending on the command, operations may accept `--param <key=value>` and `--output <file>`. Calendar generation also accepts `--year` and `--format`.

## CM ID

```sh
cm id login
cm id whoami
cm id status
cm id verify
cm id logout
```

Authentication uses CM ID through OAuth 2.0 Device Authorization and OIDC discovery. CM ID login provides identity and a CLI session, but it does not grant access to the private API or enable administrative commands. The public API does not validate CM ID tokens in this snapshot.
