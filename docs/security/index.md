# Segurança

A CLI foi projetada com segurança por padrão.

- Não embutir segredos no código ou em arquivos versionados.
- Separar configuração comum de credenciais.
- Usar CM ID para identidade, sem inventar autenticação paralela.
- Respeitar os contratos de autorização do backend.
- Omitir ou mascarar tokens e chaves em logs e mensagens de erro.
- Evitar comandos destrutivos implícitos.
- Preferir consultas de leitura e confirmações explícitas para mudanças de estado.

A CLI é um cliente: a autorização final deve ser aplicada pelo serviço de backend, não apenas pelo terminal.
