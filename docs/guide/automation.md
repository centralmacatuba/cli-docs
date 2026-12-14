# Uso em automações

A CLI pode ser usada em scripts, jobs e pipelines.

## Boas práticas

- Prefira `--json` para saída que será processada.
- Trate códigos de saída diferentes de zero como falha.
- Defina explicitamente o perfil/ambiente quando aplicável.
- Não imprima tokens nem armazene segredos no repositório.
- Evite depender de mensagens humanas, cores ou formatação de terminal.

## Exemplos

```sh
cm --json doctor
cm --json status
cm --json monitor status
cm --json mcraft network search survival --limit 10
```

A opção global `--json` é implementada por vários comandos, mas a forma da resposta varia conforme o grupo — a ajuda contextual (`--help`) descreve comandos e opções, não os campos JSON. Exemplos de campos na versão 0.1.1:

- `cm --json status`: `group`, `overall` (estado agregado), `services` (lista com o estado de cada serviço) e `sources`.
- `cm --json doctor`: `cli`, `node` (`version`, `supported`), `platform`, `architecture` e `config` (`path`, `exists`, `valid`, `issues`, `fixed`).
- `cm --json version`: `name` e `version`. `cm --json language`: `language` e `supported`.

Para os demais comandos, execute uma vez com `--json` e inspecione a saída da versão instalada antes de depender dos campos em automações.
