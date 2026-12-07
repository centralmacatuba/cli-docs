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

A opção global `--json` é implementada por vários comandos, mas a forma da resposta varia conforme o grupo. Consulte `cm <grupo> <comando> --help` antes de integrar a saída em automações.
