# Central Macatuba - CLI | Planejamento

> Planejamento oficial da documentação e do portal da CLI da Central Macatuba.

## 1. Objetivo

Criar uma documentação pública, versionável e bilíngue para a CLI da Central Macatuba, com conteúdo em português do Brasil como idioma padrão e inglês como idioma alternativo.

A documentação será publicada em:

- **Documentação oficial:** https://cli.centralmacatuba.qzz.io
- **Repositório da CLI:** https://github.com/centralmacatuba/cli
- **Repositório da documentação:** https://github.com/centralmacatuba/cli-docs

O projeto será independente e não deve sugerir vínculo institucional com a Prefeitura Municipal de Macatuba.

## 2. Decisões de arquitetura

- Repositório separado: `centralmacatuba/cli-docs`.
- Gerador: VitePress.
- Hospedagem: GitHub Pages.
- Domínio personalizado: `cli.centralmacatuba.qzz.io`.
- Idioma principal: pt-BR.
- Idioma secundário: en-US.
- Tema: VitePress padrão, com identidade visual Central Macatuba (vermelho, preto e branco), responsivo e acessível.
- Conteúdo escrito em Markdown e componentes Vue apenas quando agregarem valor.
- Versões/documentação alinhadas às versões publicadas da CLI.
- Não duplicar manualmente a implementação dos comandos: a referência de comandos deve ser derivada de metadados/saída estruturada da CLI sempre que o repositório da CLI oferecer uma fonte confiável.
- O portal institucional da CLI e a documentação podem compartilhar este repositório; inicialmente, a raiz do domínio será a própria documentação.

## 3. Escopo da documentação

### Introdução
- Visão geral e finalidade da CLI.
- Principais recursos.
- Requisitos e compatibilidade.
- Instalação e atualização.
- Primeiros passos.

### Uso
- Sintaxe padrão: `cm <grupo> <recurso> <ação> [argumentos] [opções]`.
- Ajuda global e ajuda contextual.
- Opções globais, saída JSON e códigos de saída.
- Perfis, configuração e idioma.
- Exemplos de automação e scripts.

### Referência de comandos
Documentar os grupos e comandos realmente existentes na versão publicada, incluindo:
- descrição e finalidade;
- sintaxe, argumentos e opções;
- exemplos;
- requisitos de autenticação/permissões;
- comportamento de saída e erros;
- indicação explícita de operações somente leitura ou que alteram estado.

A lista de grupos não deve ser tratada como contrato antes de ser conferida no código/CLI. A documentação deve evitar inventar comandos ou prometer funcionalidades ainda não implementadas.

### Integrações
- Central Macatuba API e SDK.
- CM ID e autenticação.
- HOST e monitoramento.
- Mcraft e seus serviços.
- Wiki e Fórum.
- Requisitos, escopos, limites, disponibilidade e política de dados de cada integração.

### Operação e segurança
- Configuração e armazenamento local.
- Credenciais, tokens e logout.
- Boas práticas para CI/CD.
- Diagnóstico com doctor e verify.
- Privacidade, rede, timeouts e tratamento de erros.
- Operações destrutivas, confirmações e proteção de segredos.

### Suporte
- Solução de problemas.
- FAQ.
- Como reportar bugs e solicitar recursos.
- Política de suporte e segurança.
- Changelog e compatibilidade de versões.

## 4. Estrutura planejada

```text
cli-docs/
├── .github/
│   └── workflows/
│       ├── docs.yml
│       ├── sync-pnpm-lockfile.yml
│       └── link-check.yml
├── .gitignore
├── .npmrc
├── README.md
├── package.json
├── pnpm-workspace.yaml
├── pnpm-lock.yaml
├── tsconfig.json
├── docs/
│   ├── .vitepress/
│   │   ├── config.ts
│   │   └── theme/
│   ├── index.md
│   ├── guide/
│   ├── commands/
│   │   ├── manifest.json
│   │   └── generated.md (gerado)
│   ├── releases.md
│   ├── 404.md
│   ├── integrations/
│   ├── security/
│   ├── troubleshooting/
│   ├── reference/
│   └── en/
└── scripts/
    ├── validate-docs.mjs
    ├── generate-command-reference.mjs
    └── check-links.mjs
```

A estrutura final poderá evoluir durante a implementação, sem perder a separação entre guia, referência de comandos, integrações e suporte.

## 5. Publicação e domínio

1. Configurar VitePress para gerar o site em `docs/.vitepress/dist`.
2. Publicar via GitHub Actions e GitHub Pages usando permissões mínimas.
3. Executar build e validações em pull requests.
4. Publicar somente após alterações na documentação ou na configuração de deploy.
5. Configurar `cli.centralmacatuba.qzz.io` como custom domain no GitHub Pages.
6. Criar o registro DNS CNAME `cli` apontando para `centralmacatuba.github.io`.
7. Adicionar o arquivo CNAME ao conteúdo publicado e habilitar HTTPS após a validação do domínio.

A configuração DNS e a ativação de Pages dependem de acesso ao painel do provedor/GitHub e devem ser verificadas separadamente; o workflow não deve presumir que essas etapas já foram concluídas.

## 6. Qualidade e automação

- Build reproduzível com versão de Node.js e pnpm fixadas.
- Workflow manual `sync-pnpm-lockfile.yml` para gerar/atualizar o lockfile em branches de trabalho, validar instalação congelada, auditoria e build, e fazer commit apenas do `pnpm-lock.yaml`.
- O workflow de sincronização não deve gravar diretamente na branch `principal`.
- CI em pull requests: instalação congelada, validação de estrutura, manifesto e build.
- Verificação de links externos no workflow `docs.yml` em pull requests e pushes para `principal`, além do workflow `link-check.yml` manual e semanal; links quebrados podem reprovar a CI, enquanto bloqueios/rate limits transitórios geram avisos.
- Deploy automatizado na branch principal.
- Sem segredos no repositório.
- Dependabot para dependências e GitHub Actions.
- Actions fixadas por SHA sempre que possível.
- Evitar workflows agendados ou execuções desnecessárias para reduzir consumo de minutos.
- Links externos identificados e revisados; links temporários/privados não devem ser publicados.
- Referência completa de comandos gerada a partir de manifesto estruturado com commit de origem registrado.
- Histórico de versões e página 404 publicados; cópias imutáveis por versão começam após o primeiro release real da CLI.

## 7. Critérios de conclusão

- [x] VitePress configurado com pt-BR padrão e en-US alternativo.
- [x] Navegação e páginas iniciais implementadas.
- [x] Guia de instalação, configuração e primeiros passos.
- [x] Referência baseada nos comandos reais da CLI e manifesto versionado com commit de origem.
- [x] Mapa completo de comandos gerado e validado.
- [x] Histórico de versões e página 404 implementados.
- [x] Verificação externa de links configurada e executada na CI.
- [x] Integrações e segurança documentadas sem expor segredos.
- [ ] Layout responsivo e acessível.
- [x] Lockfile pnpm gerado e versionado.
- [x] Build e validações passando na CI.
- [ ] GitHub Pages configurado.
- [ ] Domínio personalizado e HTTPS verificados.
- [ ] README com instruções de contribuição e desenvolvimento local.

## 8. Fluxo de trabalho

- A branch principal mantém este planejamento e os documentos de governança do projeto.
- A implementação do site acontece em branches próprias e é proposta por pull request.
- Mudanças de conteúdo e referência devem ser revisadas junto com mudanças relevantes na CLI.
- Não declarar uma integração ou comando como disponível sem evidência no código ou em uma versão publicada.
