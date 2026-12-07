# API e identidade

## API

Os comandos API integram os contratos públicos da Central Macatuba e o SDK oficial quando disponível.

```sh
cm api --help
cm api health
cm api services
cm api services search <termo>
```

Os subgrupos de domínio podem incluir Jornal, Tempo, Mapa, Informações, SOS e outros serviços. Consulte a ajuda da versão instalada para a lista e as ações efetivamente suportadas.

## CM ID

```sh
cm id --help
cm id login
cm id whoami
cm id status
cm id verify
cm id logout
```

O fluxo de autenticação utiliza CM ID. O acesso a operações privadas depende das permissões concedidas ao cliente e ao usuário.

::: tip
Use `cm id logout` ao encerrar o uso de uma sessão em uma máquina compartilhada.
:::
