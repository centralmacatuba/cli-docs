# Primeiros passos

## 1. Confira a instalação

```sh
cm --version
cm --help
```

Os executáveis `cm` e `centralmacatuba` apontam para a mesma CLI.

## 2. Execute o diagnóstico local

```sh
cm doctor
cm doctor --help
```

O diagnóstico ajuda a identificar problemas de runtime e ambiente. Ele não substitui a verificação de disponibilidade dos serviços remotos.

## 3. Consulte os comandos disponíveis

```sh
cm integrations
cm api --help
cm mcraft --help
cm monitor --help
```

A lista de comandos exibida pela versão instalada é a referência definitiva para aquela versão.

## 4. Saída para automação

Quando suportado pelo comando:

```sh
cm --json doctor
cm --json integrations
```

Prefira JSON em scripts, em vez de analisar texto destinado à leitura humana.

## 5. Autenticação

Comandos públicos podem funcionar sem autenticação. Integrações privadas exigem uma sessão CM ID:

```sh
cm id login
cm id whoami
```

Consulte [CM ID](/integrations/cm-id) e [segurança](/security/credentials) antes de automatizar fluxos autenticados.
