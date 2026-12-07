# Referência de comandos

A sintaxe recomendada é:

```text
cm <grupo> <recurso> <ação> [argumentos] [opções]
```

A CLI também pode ser chamada pelo executável `centralmacatuba`.

## Convenções

| Verbo | Uso |
| --- | --- |
| `status` | Consultar estado atual de um serviço ou integração |
| `list` | Listar recursos |
| `get` | Consultar um recurso identificado |
| `search` | Pesquisar recursos |
| `verify` | Executar verificações de conectividade/contrato |
| `validate` | Validar configuração ou entrada local |
| `set` | Alterar configuração local |
| `login` / `logout` | Gerenciar sessão CM ID |

Nomes e argumentos devem ser conferidos na ajuda da versão instalada. Os comandos listados nas páginas desta seção são uma visão de referência, não uma garantia de que todos os endpoints estejam disponíveis em todas as versões.

## Grupos

- [Core e configuração](/commands/core)
- [API e identidade](/commands/api-id)
- [HOST e monitoramento](/commands/operations)
- [Mcraft](/commands/mcraft)
- [Wiki e Fórum](/commands/community)

## Opções comuns

- `--help`: exibe ajuda global ou contextual.
- `--version`, `-v`: exibe a versão.
- `--json`: solicita saída estruturada quando suportado.
- `--profile <nome>`: seleciona um perfil quando suportado.
- `--verbose`: amplia informações de diagnóstico quando suportado.
- `--quiet`: reduz mensagens não essenciais quando suportado.
- `--no-color`: desativa cores quando suportado.

A ajuda gerada pela CLI prevalece sobre esta lista em caso de divergência.
