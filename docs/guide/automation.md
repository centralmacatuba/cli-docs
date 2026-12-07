# Uso em automações

A CLI foi projetada para ser utilizável em scripts, jobs e pipelines.

## Boas práticas

- Prefira `--json` para saída que será processada.
- Trate códigos de saída diferentes de zero como falha.
- Defina explicitamente o perfil/ambiente quando aplicável.
- Não imprima tokens nem armazene segredos no repositório.
- Use timeouts e retries no orquestrador quando a integração remota permitir.
- Evite depender de mensagens humanas, cores ou formatação de terminal.

## Exemplos

```sh
cm --json doctor
cm --json monitor status
cm --json mcraft network list
```

Confirme os comandos e opções disponíveis com `cm <grupo> --help`. Nem todos os grupos aceitam as mesmas opções globais.
