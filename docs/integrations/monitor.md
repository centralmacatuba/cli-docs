# Monitor

A integração Monitor consulta os documentos JSON públicos do repositório/página do WebSocket Monitor.

## Fontes e autenticação

- `data/status.json`
- `data/history.json`
- `data/incidents.json`

Os três documentos são públicos e somente leitura. A CLI não envia credenciais nem exige login CM ID.

## Comandos

```sh
cm monitor status
cm monitor services
cm monitor incidents
cm monitor history
cm monitor verify
```

`monitor verify` consulta os três documentos em paralelo, valida seus contratos básicos e exige `generatedAt` com até 45 minutos. Falha de rede, schema incompatível ou dados antigos resultam em código de saída diferente de zero. Os grupos `core`, `host` e `mcraft` são derivados dos monitores publicados pelos repositórios Upptime; ausência de dados nunca é interpretada como disponibilidade. Desde a 0.1.5, essa leitura é feita pela SDK `@centralmacatuba/status@0.1.0`: serviços expõem `stateSince`, monitores desligados intencionalmente aparecem como `disabled` (sem marcação de desatualização) e a idade do histórico do Upptime, sozinha, não gera `unknown`.
