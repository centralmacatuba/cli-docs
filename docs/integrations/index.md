# Integrações

A CLI conecta-se a serviços do ecossistema por adaptadores isolados. Cada integração deve documentar origem dos dados, autenticação, operações disponíveis e limitações.

| Integração | Finalidade | Autenticação |
| --- | --- | --- |
| Central Macatuba API / SDK | Dados e serviços públicos | Pública ou CM ID conforme endpoint |
| CM ID | Identidade e sessão | OAuth 2.0 / OIDC |
| HOST | Estado operacional exposto | Conforme endpoint |
| Monitor | Uptime, serviços e incidentes | Conforme configuração |
| Mcraft | Rede e serviços de jogos | Pública ou credencial quando exigida |
| Wiki | Consulta de páginas e categorias | Leitura pública |
| Fórum | Consulta de categorias e tópicos | Leitura pública |

A disponibilidade efetiva depende da versão da CLI, do contrato do serviço e de sua configuração. A CLI não deve contornar autenticação nem autorização.
