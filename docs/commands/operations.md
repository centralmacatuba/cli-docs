# HOST e monitoramento

## HOST

```sh
cm host --help
cm host status
cm host doctor
cm host api health
```

Os comandos HOST consultam status público e a integridade da API. Não equivalem a acesso administrativo ao servidor de hospedagem.

## Monitor

```sh
cm monitor --help
cm monitor status
cm monitor services
cm monitor incidents
cm monitor history
```

O grupo monitor consulta o WebSocket Monitor. A versão atual não possui `cm monitor verify`.

## Status agregado

```sh
cm status --help
cm status
cm status --group core
cm status --group host
cm status --group mcraft
cm status --group all
cm status --filter <termo>
```

O grupo é informado pela opção `--group`, não como argumento posicional. Os valores aceitos são `all`, `core`, `host` e `mcraft`.
