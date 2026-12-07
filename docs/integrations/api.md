# Central Macatuba API e SDK

A CLI prioriza o pacote oficial `@centralmacatuba/api` para consumir contratos e serviços da API, evitando duplicar clientes HTTP e regras de negócio.

- O contrato OpenAPI e o SDK são a referência técnica.
- A API é a autoridade para autenticação, autorização e validação.
- Comandos públicos funcionam sem login quando o endpoint é público.
- A CLI não expõe endpoints privados da API neste snapshot; o login CM ID não autoriza requisições à API.
- Não inventar rotas nem inferir operações não documentadas.

> **Requisito de instalação:** no snapshot documentado, `@centralmacatuba/api` ainda não foi publicado no npm. Os comandos `cm api` exigem que esse pacote esteja instalado no mesmo ambiente da CLI. Ainda não há um comando público de instalação; consulte os mantenedores sobre o canal de distribuição autorizado antes de tentar usar esses comandos.

```sh
cm api health
cm api services
cm api services search <termo>
```

Consulte `cm api --help` para os recursos e opções disponíveis na versão instalada.
