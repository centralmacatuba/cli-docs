# Core e configuração

## Ajuda e versão

A CLI possui ajuda contextual e a opção global de versão:

```sh
cm --help
cm --version
cm -v
```

Não existe um subcomando `cm version`; use `--version` ou `-v`.

## Diagnóstico

```sh
cm doctor
```

O diagnóstico verifica o runtime Node.js, a plataforma e a configuração local. A versão atual não oferece `doctor --fix`.

## Configuração

```sh
cm config path
cm config get <chave>
cm config set <chave> <valor>
```

A versão atual não possui `config list` nem `config validate`. Para consultar as chaves disponíveis e seu comportamento, consulte a ajuda e a documentação da versão instalada.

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
```

`update check` consulta a versão publicada no npm. `update install` instala a versão mais recente usando npm ou pnpm; consulte `cm update install --help` para as opções.

## Autocompletar

```sh
cm completion bash
cm completion zsh
cm completion fish
cm completion powershell
```
