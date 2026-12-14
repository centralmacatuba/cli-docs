# Security

- Never commit secrets or embed credentials in source code.
- Keep ordinary configuration separate from credentials.
- Use CM ID for identity and respect backend authorization.
- Redact tokens and keys from logs and error messages.
- Avoid implicit destructive commands.
- Require explicit confirmation for state-changing operations.

The backend remains the authority for access control.
