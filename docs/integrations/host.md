# HOST

A integração HOST oferece consultas públicas e somente leitura sobre o estado operacional exposto.

## Fontes e autenticação

- Lê o `.upptimerc.yml` público de `centralmacatuba/status` e `centralmacatuba/status-host`.
- Descobre dinamicamente os monitores ativos na propriedade `sites`.
- Consulta os arquivos públicos `history/<slug>.yml` correspondentes.
- `host status` e `host doctor` não exigem token, login CM ID ou segredo HMAC. O subcomando `host api health` usa o SDK `@centralmacatuba/api` e depende da disponibilidade desse pacote no mesmo ambiente da CLI.
- Novos monitores passam a aparecer quando a configuração e os históricos públicos são publicados.

## Comandos

```sh
cm host status
cm host doctor
cm host api health
```

O grupo HOST expõe somente estado e health checks nesta etapa. A CLI não administra contas, hospedagem ou configurações privadas. O login OIDC destinado ao aplicativo web não fornece uma sessão nativa de administração para a CLI; a API Admin HMAC é servidor-servidor e seu segredo não deve ser distribuído aos usuários.

A disponibilidade depende dos repositórios e arquivos públicos de status.
