# API e identidade

## API

> **SDK:** os comandos `cm api` usam o pacote oficial [`@centralmacatuba/api`](https://www.npmjs.com/package/@centralmacatuba/api) (0.1.1, versão exata fixada), publicado no npm e dependência normal da CLI — instalar só a CLI basta, sem instalar o SDK separadamente.

A CLI registra os comandos a partir da lista de operações disponíveis no SDK. Os nomes abaixo refletem a versão publicada documentada (0.1.4); confirme-os com `cm api --help`.

### Saúde e catálogo de serviços

```sh
cm api health
cm api health verify
cm api status
cm api endpoints
cm api services
cm api services list
cm api services search <termo>
cm api services export --output <arquivo>
```

### Recursos

Os recursos disponíveis incluem:

| Recurso | Ações |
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

Exemplos:

```sh
cm api jornal search Macatuba
cm api mapa search praça
cm api informacoes search --param q=atendimento
cm api servicos cursos search --param q=programação
cm api calendario generate --year 2026 --format pdf
cm api calendario generate --year 2026 --format pdf --return url
cm api sos list-alerts --notifications-granted
```

> **SOS não é serviço de emergência:** `cm api sos list-alerts` apenas lista alertas públicos do módulo SOS da Central Macatuba; ele não recebe chamadas nem despacha atendimento. Em emergência, ligue **190** (Polícia), **193** (Bombeiros) ou **192** (SAMU).

As operações podem aceitar `--param <chave=valor>` e `--output <arquivo>`, conforme o comando. O comando de calendário também aceita `--year`, `--format` e `--return blob|url`: o padrão `blob` salva o arquivo (`pdf`/`png`); `--return url` devolve o JSON `{ano, formato, url}` com a URL pública do arquivo no R2 e não é aceito com `--format json`.

## CM ID

```sh
cm id login
cm id whoami
cm id status
cm id verify
cm id logout
```

O fluxo de autenticação utiliza CM ID por OAuth 2.0 Device Authorization e descoberta OIDC. O login CM ID fornece identidade e sessão à CLI, mas não concede acesso à API privada nem habilita comandos administrativos. A API pública não valida tokens CM ID.

::: tip
Use `cm id logout` ao encerrar o uso de uma sessão em uma máquina compartilhada.
:::
