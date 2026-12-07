# Histórico de versões

Esta página registra a evolução da CLI e identifica qual snapshot da implementação esta documentação descreve.

## Snapshot documentado

| Campo | Valor |
| --- | --- |
| Pacote | `@centralmacatuba/cli` |
| Versão declarada | `0.1.0` |
| Estado | Em desenvolvimento; ainda não representa um release publicado |
| Repositório | [centralmacatuba/cli](https://github.com/centralmacatuba/cli) |
| Branch de referência | `feat/monitor-verify-network-search` |
| Commit de referência | `cec4aee04fe52edacd433fe9976e6a8e7f9f9ce8` |

## Mudanças cobertas

- [PR #1 — Fundação da CLI](https://github.com/centralmacatuba/cli/pull/1): executáveis, configuração, API pública, CM ID e cofre local.
- [PR #2 — Grupos operacionais](https://github.com/centralmacatuba/cli/pull/2): status agregado, HOST, Mcraft, monitoramento, completion e atualização.
- [PR #3 — Wiki e Fórum](https://github.com/centralmacatuba/cli/pull/3): consultas públicas somente leitura e autocomplete contextual.
- [PR #4 — Verificação e manutenção](https://github.com/centralmacatuba/cli/pull/4): `monitor verify`, pesquisa Network, inventário de integrações, reparo seguro, inspeção de configuração e `version`.

## Política de versionamento

Enquanto a CLI não tiver um release publicado, o site acompanha o snapshot de desenvolvimento identificado acima. Após o primeiro release, cada versão publicada terá uma cópia imutável da documentação em um diretório versionado (por exemplo, `versions/0.1.x/`) e o site manterá uma versão Latest separada. Não trate a versão `0.1.0` declarada no `package.json` como publicação npm concluída.
