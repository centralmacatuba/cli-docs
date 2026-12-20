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
cm monitor verify
```

`monitor verify` consulta os documentos públicos `status`, `history` e `incidents` em paralelo. Valida a estrutura e o campo `generatedAt`; documentos ausentes, inválidos, futuros ou com mais de 45 minutos fazem a verificação falhar com código de saída diferente de zero.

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

Desde a 0.1.5, a leitura de status usa a SDK `@centralmacatuba/status@0.1.0`. Cada serviço expõe `stateSince` (desde quando está no estado atual); monitores intencionalmente desligados aparecem como `disabled`, sem serem marcados como desatualizados, e a idade do histórico do Upptime, sozinha, não transforma um serviço estável em `unknown`.
