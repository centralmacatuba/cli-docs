# CM ID

CM ID fornece identidade e autenticação para o login da CLI. A sessão CM ID não concede acesso à API privada nem habilita operações administrativas.

```sh
cm id login
cm id whoami
cm id status
cm id verify
cm id logout
```

O login usa OAuth 2.0 Device Authorization e descoberta OIDC, com o cliente público oficial registrado no CM ID (client_id gerado `mBsfwLdpVGOtFgIKeRrAuTHhlGRzGgAN`, sem client_id pré-definido) e escopo padrão `openid profile offline_access`. Se o CM ID não responder, os comandos `id *` informam a indisponibilidade de forma clara. Os ID Tokens são validados em **ES256 via JWKS**, conferindo `id_token_signing_alg_values_supported` do discovery, além de issuer, audience e expiração. Quem usa login CM ID deve manter a CLI na **0.1.4 ou superior**: versões até a 0.1.3 validavam EdDSA e falham com os tokens atuais.

## Cuidados
- Não compartilhe códigos de dispositivo ou tokens.
- Não cole tokens em issues, logs ou capturas de tela.
- Use logout em dispositivos compartilhados.
- Conceda somente os escopos necessários.
- Se a sessão expirar, autentique novamente pelo fluxo oficial.

Veja [credenciais e sessões](/security/credentials).
