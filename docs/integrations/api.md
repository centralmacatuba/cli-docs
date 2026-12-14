# Central Macatuba API e SDK

A CLI prioriza o pacote oficial `@centralmacatuba/api` para consumir contratos e serviços da API, evitando duplicar clientes HTTP e regras de negócio.

- O contrato OpenAPI e o SDK são a referência técnica.
- A API é a autoridade para autenticação, autorização e validação.
- Comandos públicos funcionam sem login quando o endpoint é público.
- A CLI não expõe endpoints privados da API; o login CM ID não autoriza requisições à API.
- Não inventar rotas nem inferir operações não documentadas.

> **Instalação:** [`@centralmacatuba/api@0.1.0`](https://www.npmjs.com/package/@centralmacatuba/api) está publicado no npm e é dependência normal da CLI — instalar só a CLI basta. Quem quiser usar o SDK diretamente pode instalá-lo com `npm install @centralmacatuba/api`.

```sh
cm api health
cm api services
cm api services search <termo>
```

Consulte `cm api --help` para os recursos e opções disponíveis na versão instalada. O recurso `sos` apenas lista alertas públicos: o SOS não é serviço de emergência nem recebe chamadas emergenciais — em emergência, ligue 190, 193 ou 192.
