# API e identidade

## API

> **Requisito do SDK:** no snapshot documentado, `@centralmacatuba/api` ainda não foi publicado no npm. Os comandos `cm api` exigem que o pacote esteja instalado no mesmo ambiente da CLI. Consulte os mantenedores sobre o canal de distribuição autorizado; não há instalação pública disponível neste momento.

A CLI registra os comandos a partir da lista de operações disponíveis no adaptador API. Os nomes abaixo refletem a implementação de desenvolvimento atualmente documentada; confirme-os com `cm api --help`.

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
cm api sos list-alerts --notifications-granted
```

As operações podem aceitar `--param <chave=valor>` e `--output <arquivo>`, conforme o comando. O comando de calendário também aceita `--year` e `--format`.

## CM ID

```sh
cm id login
cm id whoami
cm id status
cm id verify
cm id logout
```

O fluxo de autenticação utiliza CM ID por OAuth 2.0 Device Authorization e descoberta OIDC. O login CM ID fornece identidade e sessão à CLI, mas não concede acesso à API privada nem habilita comandos administrativos. A API pública não valida tokens CM ID neste snapshot.

::: tip
Use `cm id logout` ao encerrar o uso de uma sessão em uma máquina compartilhada.
:::
