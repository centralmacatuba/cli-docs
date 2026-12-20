# CM ID

CM ID provides identity and authentication for CLI sign-in. A CM ID session does not grant access to the private API or enable administrative operations.

```sh
cm id login
cm id whoami
cm id status
cm id verify
cm id logout
```

Login uses OAuth 2.0 Device Authorization and OIDC discovery, with the official public client registered in CM ID (generated client_id `mBsfwLdpVGOtFgIKeRrAuTHhlGRzGgAN`, no predefined client_id) and default scope `openid profile offline_access`. If CM ID does not respond, the `id *` commands report the unavailability clearly. ID Tokens are validated as **ES256 via JWKS**, checking `id_token_signing_alg_values_supported` from discovery, in addition to issuer, audience, and expiration. Anyone using CM ID login should keep the CLI on **0.1.4 or later**: versions up to 0.1.3 validated EdDSA and fail with current tokens.

## Security reminders

- Do not share device codes or tokens.
- Never paste tokens into issues, logs, or screenshots.
- Log out on shared devices.
- Grant only the required scopes.
- If a session expires, authenticate again through the official flow.

See [Credentials and sessions](/en/security/credentials).
