# Core e configuração

## Versão e ajuda

```sh
cm --help
cm --version
cm version
```

## Diagnóstico

```sh
cm doctor
cm doctor --fix
```

O modo de correção deve ser usado com atenção: revise as ações propostas antes de confirmar alterações no ambiente.

## Integrações

```sh
cm integrations
cm integrations --help
```

Apresenta os adaptadores/integradores reconhecidos pela CLI e seu estado quando essa informação estiver disponível.

## Configuração

```sh
cm config path
cm config list
cm config get <chave>
cm config set <chave> <valor>
cm config validate
```

## Idioma

```sh
cm language
cm language set pt-BR
cm language set en
```

## Atualização

```sh
cm self-update
cm self-update --help
cm update check
cm update install
```

Os mecanismos de atualização podem depender do canal de instalação. Não execute instaladores de fontes não confiáveis.
