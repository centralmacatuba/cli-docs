# Core e configuração

## Ajuda e versão

```sh
cm --help
cm --version
cm -v
cm version
```

A opção global `--version` (ou `-v`) continua disponível. O subcomando `version` também exibe a versão instalada.

## Diagnóstico

```sh
cm doctor
cm doctor --fix
```

O diagnóstico verifica o runtime Node.js, a plataforma e a configuração local. `doctor --fix` cria o arquivo padrão de configuração somente quando ele ainda não existe; não sobrescreve nem tenta reparar arquivos existentes.

## Inventário de integrações

```sh
cm integrations
cm integrations list
cm integrations list --filter <termo>
```

O inventário é local: informa integrações conhecidas, modos de acesso e pré-requisitos. Não é uma verificação de disponibilidade em tempo real.

## Configuração

```sh
cm config path
cm config get <chave>
cm config list
cm config list --all-profiles
cm config validate
cm config set <chave> <valor>
```

`config list` lista o perfil ativo ou todos os perfis. Valores de chaves cujo nome indica segredo (como `token` ou `password`) são mascarados; a máscara não analisa o valor, então credenciais embutidas em outras chaves (por exemplo, uma URL com usuário e senha em `api.baseUrl`) aparecem completas — não compartilhe a saída sem revisar. `config validate` verifica JSON, estrutura e perfis persistidos sem alterar o arquivo.

## Idioma

```sh
cm language
cm language set pt-BR
cm language set en
```

## Atualização

```sh
cm update check
cm update install
cm self-update
```

`self-update` é um atalho para instalar a versão mais recente publicada no npm, com suporte a `--manager npm|pnpm`.

## Autocompletar

```sh
cm completion bash
cm completion zsh
cm completion fish
cm completion powershell
```
