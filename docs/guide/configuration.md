# Configuração

A CLI oferece configuração local e perfis para separar ambientes, como desenvolvimento e produção.

Consulte a ajuda da versão instalada:

```sh
cm config --help
cm config list
cm config path
cm config validate
```

A interface de configuração pode evoluir entre versões. Use `cm config get <chave>` e `cm config set <chave> <valor>` apenas para opções listadas pela própria CLI.

## Idioma

A CLI usa português do Brasil como idioma padrão e oferece inglês:

```sh
cm language
cm language set pt-BR
cm language set en
```

## Perfis

Use `--profile <nome>` quando o comando oferecer suporte a perfis. Evite armazenar tokens, senhas ou chaves de API em arquivos de configuração comuns.

## Validar

```sh
cm config validate
cm doctor
```

A validação deve ser executada após alterações de configuração ou migrações de versão.
