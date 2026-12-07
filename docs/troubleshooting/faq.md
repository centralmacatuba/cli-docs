# Perguntas frequentes

## Qual é o executável?
`centralmacatuba` é o nome completo; `cm` é o alias curto.

## Preciso fazer login?
Não. O CM ID fornece identidade e sessão à CLI, mas não concede autorização à API privada. Neste snapshot, a CLI não expõe operações da API privada que possam ser habilitadas pelo login.

## A CLI altera dados remotos?
As integrações documentadas são predominantemente de consulta. Qualquer operação remota de escrita deve ser claramente identificada na ajuda do comando.

## Como descubro o que minha versão suporta?
Execute `cm --help` e `cm <grupo> --help`. A ajuda do binário instalado é a fonte definitiva para aquela versão.

## Onde reporto um problema?
Abra um issue em https://github.com/centralmacatuba/cli/issues sem incluir tokens, dados pessoais ou informações sensíveis.
