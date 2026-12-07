# Integrações

A CLI usa adaptadores isolados para consultar serviços do ecossistema. As integrações abaixo respeitam os contratos, limites e regras de autorização das fontes.

| Integração | Finalidade | Autenticação e acesso | Detalhes |
| --- | --- | --- | --- |
| Central Macatuba API / SDK | Dados e serviços públicos | Consultas públicas anônimas; a API privada não é exposta nem autorizada por CM ID. O pacote `@centralmacatuba/api` ainda não está publicado no npm e precisa estar instalado no mesmo ambiente da CLI. | [API e SDK](/integrations/api) |
| CM ID | Identidade e sessão da CLI | OAuth 2.0 Device Authorization / OIDC para login; não concede acesso à API privada. | [CM ID](/integrations/cm-id) |
| HOST | Estado operacional exposto | Consultas públicas e somente leitura: configurações/históricos Upptime e health checks públicos. Não exige credencial. | [HOST](/integrations/host) |
| Monitor | Uptime, serviços e incidentes | Documentos JSON públicos de status, histórico e incidentes. Não exige credencial. | [Monitor](/integrations/monitor) |
| Mcraft | Rede e serviços de jogos | Consultas públicas e somente leitura. Nenhum comando Mcraft deste snapshot exige credencial. | [Mcraft](/integrations/mcraft) |
| Wiki | Consulta de páginas e categorias | Leitura pública e anônima. | [Wiki e Fórum](/integrations/community) |
| Fórum | Consulta de categorias e tópicos | Leitura pública e anônima. | [Wiki e Fórum](/integrations/community) |

A disponibilidade efetiva depende da versão da CLI e dos serviços de origem. A CLI não contorna autenticação nem autorização.