# Central Macatuba API e SDK

A CLI prioriza o pacote oficial `@centralmacatuba/api` para consumir contratos e serviços da API, evitando duplicar clientes HTTP e regras de negócio.

- O contrato OpenAPI e o SDK são a referência técnica.
- A API é a autoridade para autenticação, autorização e validação.
- Comandos públicos funcionam sem login quando o endpoint é público.
- Endpoints privados exigem sessão e permissões adequadas.
- Não inventar rotas nem inferir operações não documentadas.

```sh
cm api health
cm api services
cm api services search <termo>
```

Consulte `cm api --help` para os recursos e opções disponíveis na versão instalada.
