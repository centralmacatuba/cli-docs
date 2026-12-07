---
layout: home
title: Central Macatuba - CLI
titleTemplate: Documentação oficial

hero:
  name: Central Macatuba - CLI
  text: O ecossistema Central Macatuba no seu terminal.
  tagline: Uma interface de linha de comando para desenvolvedores, operadores e automações.
  image:
    src: /logo.svg
    alt: Marca da Central Macatuba
  actions:
    - theme: brand
      text: Começar agora
      link: /guide/installation
    - theme: alt
      text: Explorar comandos
      link: /commands/

features:
  - icon: ⚡
    title: Uma interface unificada
    details: Acesse os domínios e serviços do ecossistema por comandos consistentes.
  - icon: 🧰
    title: Feita para automação
    details: Saída estruturada, opções previsíveis e suporte a scripts e pipelines.
  - icon: 🔐
    title: Segurança em primeiro lugar
    details: Autenticação CM ID, configuração local e cuidado com credenciais.
  - icon: 🧩
    title: Modular
    details: Grupos de comandos organizados por domínio e integrações.
---

## Comece em poucos minutos

Instale o pacote quando uma versão estiver publicada no npm:

```sh
npm install --global @centralmacatuba/cli
```

Depois consulte a ajuda:

```sh
cm --help
cm --version
```

::: warning Estado do projeto
A CLI e suas integrações evoluem por branches e pull requests. Esta documentação descreve o snapshot identificado no [histórico de versões](/releases); disponibilidade, nomes e opções devem ser confirmados na versão instalada com `cm --help`. A publicação do pacote e a configuração do domínio são etapas independentes.
:::

## Navegação

- [Instalação](/guide/installation)
- [Primeiros passos](/guide/quick-start)
- [Configuração](/guide/configuration)
- [Referência de comandos](/commands/)
- [Mapa completo de comandos](/commands/generated)
- [Histórico de versões](/releases)
- [Integrações](/integrations/)
- [Segurança](/security/)
- [Suporte e solução de problemas](/troubleshooting/)
