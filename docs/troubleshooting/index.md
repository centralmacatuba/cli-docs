# Solução de problemas

## A CLI não inicia
- Confirme Node.js 22.22.2 ou superior.
- Reinstale o pacote pelo gerenciador utilizado.
- Execute `cm doctor`.
- Verifique se o executável `cm` está no PATH.

## Uma integração não responde
- Execute o comando `verify` correspondente, quando disponível.
- Confirme conectividade e DNS.
- Verifique se o serviço remoto está operacional.
- Diferencie falhas locais de erros HTTP/autorização.

## Erro de autenticação
- Execute `cm id status`.
- Refaça o login com `cm id login`.
- Confirme se a conta possui permissão para o recurso.
- Não compartilhe tokens para facilitar o diagnóstico.

## Configuração inválida

```sh
cm config validate
cm config list
cm config path
cm doctor
```

Ao abrir um issue, inclua versão da CLI, sistema operacional, comando (sem segredos) e mensagem de erro sanitizada.
