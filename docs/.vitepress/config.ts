import { defineConfig } from 'vitepress'

const runtimeEnv = (globalThis as typeof globalThis & { process?: { env?: Record<string, string | undefined> } }).process?.env

const ptNav = [
  { text: 'Início', link: '/' },
  { text: 'Guia', link: '/guide/installation' },
  { text: 'Comandos', link: '/commands/' },
  { text: 'Integrações', link: '/integrations/' },
  { text: 'HOST', link: '/integrations/host' },
  { text: 'Monitor', link: '/integrations/monitor' },
  { text: 'Segurança', link: '/security/' },
  { text: 'Versões', link: '/releases' },
  { text: 'Suporte', link: '/troubleshooting/' },
]

const enNav = [
  { text: 'Home', link: '/en/' },
  { text: 'Guide', link: '/en/guide/installation' },
  { text: 'Commands', link: '/en/commands/' },
  { text: 'Integrations', link: '/en/integrations/' },
  { text: 'HOST', link: '/en/integrations/host' },
  { text: 'Monitor', link: '/en/integrations/monitor' },
  { text: 'Security', link: '/en/security/' },
  { text: 'Versions', link: '/en/releases' },
  { text: 'Support', link: '/en/troubleshooting/' },
]

export default defineConfig({
  title: 'Central Macatuba - CLI',
  description: 'Documentação oficial da CLI da Central Macatuba.',
  lang: 'pt-BR',
  cleanUrls: true,
  base: runtimeEnv?.VITEPRESS_BASE || '/',
  lastUpdated: true,
  sitemap: { hostname: 'https://cli.centralmacatuba.qzz.io' },
  vite: { build: { target: 'es2022' } },
  head: [
    ['meta', { name: 'theme-color', content: '#ff0000' }],
    ['meta', { property: 'og:site_name', content: 'Central Macatuba - CLI' }],
  ],
  themeConfig: {
    logo: { light: '/logo.svg', dark: '/logo.svg' },
    siteTitle: 'Central Macatuba - CLI',
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: { buttonText: 'Pesquisar', buttonAriaLabel: 'Pesquisar documentação' },
              modal: {
                displayDetails: 'Mostrar lista detalhada',
                resetButtonTitle: 'Limpar pesquisa',
                backButtonTitle: 'Fechar pesquisa',
                noResultsText: 'Nenhum resultado encontrado',
                footer: {
                  selectText: 'para selecionar',
                  selectKeyAriaLabel: 'Enter',
                  navigateText: 'para navegar',
                  navigateUpKeyAriaLabel: 'seta para cima',
                  navigateDownKeyAriaLabel: 'seta para baixo',
                  closeText: 'para fechar',
                  closeKeyAriaLabel: 'Esc',
                },
              },
            },
          },
        },
      },
    },
    socialLinks: [{ icon: 'github', link: 'https://github.com/centralmacatuba/cli' }],
    nav: ptNav,
    sidebar: {
      '/guide/': [
        { text: 'Começando', items: [
          { text: 'Instalação', link: '/guide/installation' },
          { text: 'Primeiros passos', link: '/guide/quick-start' },
          { text: 'Configuração', link: '/guide/configuration' },
          { text: 'Uso em automações', link: '/guide/automation' },
          { text: 'Histórico de versões', link: '/releases' },
        ] },
      ],
      '/commands/': [
        { text: 'Referência', items: [
          { text: 'Visão geral', link: '/commands/' },
          { text: 'Mapa completo de comandos', link: '/commands/generated' },
          { text: 'Core e configuração', link: '/commands/core' },
          { text: 'API e identidade', link: '/commands/api-id' },
          { text: 'HOST e monitoramento', link: '/commands/operations' },
          { text: 'Mcraft', link: '/commands/mcraft' },
          { text: 'Wiki e Fórum', link: '/commands/community' },
        ] },
      ],
      '/integrations/': [
        { text: 'Integrações', items: [
          { text: 'Visão geral', link: '/integrations/' },
          { text: 'API e SDK', link: '/integrations/api' },
          { text: 'HOST', link: '/integrations/host' },
          { text: 'Monitor', link: '/integrations/monitor' },
          { text: 'CM ID', link: '/integrations/cm-id' },
          { text: 'Mcraft', link: '/integrations/mcraft' },
          { text: 'Wiki e Fórum', link: '/integrations/community' },
        ] },
      ],
      '/security/': [
        { text: 'Segurança', items: [
          { text: 'Princípios', link: '/security/' },
          { text: 'Credenciais e sessões', link: '/security/credentials' },
        ] },
      ],
      '/troubleshooting/': [
        { text: 'Suporte', items: [
          { text: 'Solução de problemas', link: '/troubleshooting/' },
          { text: 'FAQ', link: '/troubleshooting/faq' },
        ] },
      ],
      '/en/guide/': [
        { text: 'Getting started', items: [
          { text: 'Installation', link: '/en/guide/installation' },
          { text: 'Quick start', link: '/en/guide/quick-start' },
          { text: 'Configuration', link: '/en/guide/configuration' },
          { text: 'Automation', link: '/en/guide/automation' },
          { text: 'Release history', link: '/en/releases' },
        ] },
      ],
      '/en/commands/': [
        { text: 'Command reference', items: [
          { text: 'Overview', link: '/en/commands/' },
          { text: 'Full command map', link: '/en/commands/generated' },
          { text: 'Core and configuration', link: '/en/commands/core' },
          { text: 'API and identity', link: '/en/commands/api-id' },
          { text: 'HOST and monitoring', link: '/en/commands/operations' },
          { text: 'Mcraft', link: '/en/commands/mcraft' },
          { text: 'Wiki and Forum', link: '/en/commands/community' },
        ] },
      ],
      '/en/integrations/': [
        { text: 'Integrations', items: [
          { text: 'Overview', link: '/en/integrations/' },
          { text: 'API and SDK', link: '/en/integrations/api' },
          { text: 'HOST', link: '/en/integrations/host' },
          { text: 'Monitor', link: '/en/integrations/monitor' },
          { text: 'CM ID', link: '/en/integrations/cm-id' },
          { text: 'Mcraft', link: '/en/integrations/mcraft' },
          { text: 'Wiki and Forum', link: '/en/integrations/community' },
        ] },
      ],
      '/en/security/': [
        { text: 'Security', items: [
          { text: 'Principles', link: '/en/security/' },
          { text: 'Credentials and sessions', link: '/en/security/credentials' },
        ] },
      ],
      '/en/troubleshooting/': [
        { text: 'Support', items: [
          { text: 'Troubleshooting', link: '/en/troubleshooting/' },
          { text: 'FAQ', link: '/en/troubleshooting/faq' },
        ] },
      ],
    },
    editLink: {
      pattern: 'https://github.com/centralmacatuba/cli-docs/edit/principal/docs/:path',
      text: 'Editar esta página no GitHub',
    },
    footer: {
      message: 'Projeto independente desenvolvido por Desenvolvedor EE (DevEE).',
      copyright: '© Central Macatuba — documentação comunitária e técnica.',
    },
    outline: { level: [2, 3], label: 'Nesta página' },
    docFooter: { prev: 'Página anterior', next: 'Próxima página' },
    lastUpdatedText: 'Última atualização',
    returnToTopLabel: 'Voltar ao topo',
    sidebarMenuLabel: 'Menu',
    darkModeSwitchLabel: 'Aparência',
    lightModeSwitchTitle: 'Mudar para o tema claro',
    darkModeSwitchTitle: 'Mudar para o tema escuro',
    skipToContentLabel: 'Pular para o conteúdo',
  },
  locales: {
    root: { label: 'Português', lang: 'pt-BR', link: '/', themeConfig: { nav: ptNav } },
    en: {
      label: 'English',
      lang: 'en-US',
      link: '/en/',
      themeConfig: {
        nav: enNav,
        editLink: {
          pattern: 'https://github.com/centralmacatuba/cli-docs/edit/principal/docs/:path',
          text: 'Edit this page on GitHub',
        },
        footer: {
          message: 'Independent project developed by Desenvolvedor EE (DevEE).',
          copyright: '© Central Macatuba — community and technical documentation.',
        },
        outline: { level: [2, 3], label: 'On this page' },
        docFooter: { prev: 'Previous page', next: 'Next page' },
        lastUpdatedText: 'Last updated',
        returnToTopLabel: 'Return to top',
        sidebarMenuLabel: 'Menu',
        darkModeSwitchLabel: 'Appearance',
        lightModeSwitchTitle: 'Switch to light theme',
        darkModeSwitchTitle: 'Switch to dark theme',
        skipToContentLabel: 'Skip to content',
      },
    },
  },
})
