# Configuração

A CLI oferece configuração local e perfis.

## Comandos disponíveis

```sh
cm config --help
cm config path
cm config get <chave>
cm config set <chave> <valor>
cm config list
cm config list --all-profiles
cm config validate
```

- `config list` lista o perfil ativo ou todos os perfis; valores de chaves cujo nome indica segredo são mascarados (a máscara não analisa o valor — revise a saída antes de compartilhar).
- `config validate` verifica JSON, estrutura e perfis persistidos sem alterar o arquivo.

Use apenas as chaves documentadas pela CLI e evite armazenar tokens, senhas ou chaves de API em configurações comuns.

## Idioma

Português do Brasil é o idioma padrão. O inglês também está disponível:

```sh
cm language
cm language set pt-BR
cm language set en
```

## Perfis

A opção global `--profile <nome>` seleciona o perfil usado pelos comandos que leem a configuração:

```sh
cm --profile production config list
```

O exemplo usa `config list` porque ele lê o perfil selecionado (`config path` só mostra o caminho do arquivo compartilhado). Perfis são criados ao gravar valores com `cm --profile <nome> config set <chave> <valor>`. Consulte `cm config --help` e a ajuda da versão instalada antes de automatizar alterações.
