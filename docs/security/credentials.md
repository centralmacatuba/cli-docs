# Credenciais e sessões

## Armazenamento

A implementação da CLI prevê cofre local cifrado para dados de sessão. A senha do cofre não deve ser persistida. Não copie o diretório de configuração para repositórios, backups públicos ou logs.

## Recomendações

1. Use uma conta individual e os menores privilégios necessários.
2. Não compartilhe tokens ou códigos de dispositivo.
3. Não passe segredos como argumentos de linha de comando quando isso puder expô-los no histórico do shell ou na lista de processos.
4. Use variáveis de ambiente/secret stores do CI para credenciais externas.
5. Faça logout em máquinas compartilhadas.
6. Revogue sessões comprometidas pelo fluxo suportado pelo CM ID.

Se uma credencial for exposta, revogue-a imediatamente no serviço emissor, substitua-a e revise logs e execuções que possam tê-la utilizado.
