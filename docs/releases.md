# Histórico de versões

Esta página registra a evolução da CLI e identifica qual versão publicada esta documentação descreve.

## Versão documentada

| Campo | Valor |
| --- | --- |
| Pacote | `@centralmacatuba/cli` |
| Versão documentada | `0.1.3` |
| Estado | Publicado no npm e no GitHub Packages (`latest: 0.1.3`) |
| Publicação | `0.1.0` em 14/12/2026 às 15:36 BRT; `0.1.1` em 14/12/2026 às 16:32 BRT; `0.1.2` em 19/12/2026 às 15:18 BRT; `0.1.3` em 19/12/2026 às 22:44 BRT |
| Repositório | [centralmacatuba/cli](https://github.com/centralmacatuba/cli) |
| Branch de referência | `principal` |
| Commit de referência | `d7b4760a7e0e9cf6c6c3369cd14f140c496e31f3` |

## Mudanças cobertas

A implementação foi desenvolvida nas PRs #1–#4 e mergeada na `principal` do repositório da CLI; a `0.1.1` atualiza dependências de runtime (commander 15 e @inquirer/prompts 9) sobre a `0.1.0`, a `0.1.2` configura o cliente CM ID oficial e a `0.1.3` adiciona `--return blob|url` ao calendário (abaixo).

- [PR #1 — Fundação da CLI](https://github.com/centralmacatuba/cli/pull/1): executáveis, configuração, API pública, CM ID e cofre local.
- [PR #2 — Grupos operacionais](https://github.com/centralmacatuba/cli/pull/2): status agregado, HOST, Mcraft, monitoramento, completion e atualização.
- [PR #3 — Wiki e Fórum](https://github.com/centralmacatuba/cli/pull/3): consultas públicas somente leitura e autocomplete contextual.
- [PR #4 — Verificação e manutenção](https://github.com/centralmacatuba/cli/pull/4): `monitor verify`, pesquisa Network, inventário de integrações, reparo seguro, inspeção de configuração e `version`.
- [PR #18 — Cliente CM ID oficial](https://github.com/centralmacatuba/cli/pull/18): `client_id` padrão passa a ser o gerado do cliente registrado no CM ID (`mBsfwLdpVGOtFgIKeRrAuTHhlGRzGgAN`, sem client_id pré-definido), escopo padrão `openid profile offline_access` e mensagem clara de indisponibilidade quando o CM ID não responde.
- [PR #20 — `--return blob|url` no calendário](https://github.com/centralmacatuba/cli/pull/20): `cm api calendario generate --return url` devolve o JSON `{ano, formato, url}` com a URL pública do arquivo no R2 (só `pdf`/`png`); sem a opção, o padrão `blob` salva o arquivo como antes. O SDK `@centralmacatuba/api` passa a ser fixado na versão exata `0.1.1`.

## Política de versionamento

O site acompanha a versão publicada identificada acima. Quando houver uma nova linha de versão, cada versão publicada poderá ter uma cópia imutável da documentação em um diretório versionado (por exemplo, `versions/0.1.x/`) e o site manterá uma versão Latest separada.
