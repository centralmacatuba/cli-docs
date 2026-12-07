# HOST e monitoramento

## HOST

```sh
cm host --help
cm host status
cm host doctor
cm host api health
```

Os comandos HOST consultam informações operacionais expostas pela integração. Não equivalem a acesso administrativo ao servidor de hospedagem.

## Monitor

```sh
cm monitor --help
cm monitor status
cm monitor services
cm monitor incidents
cm monitor history
cm monitor verify
```

O grupo monitor consulta informações de disponibilidade, serviços e incidentes quando a integração correspondente está acessível.

## Status agregado

```sh
cm status --help
cm status
cm status core
cm status host
cm status mcraft
cm status all
```

A disponibilidade dos subcomandos depende da versão e das integrações configuradas.
