# Credentials and sessions

## Storage

The CLI implementation provides an encrypted local vault for session data. The vault passphrase must not be persisted. Do not copy the configuration directory into repositories, public backups, or logs.

## Recommendations

1. Use an individual account and the least privileges required.
2. Never share tokens or device codes.
3. Avoid passing secrets as command-line arguments when they may appear in shell history or process listings.
4. Use environment variables or CI secret stores for external credentials.
5. Log out on shared machines.
6. Revoke compromised sessions through the supported CM ID flow.

If a credential is exposed, revoke it immediately at the issuing service, replace it, and review logs and runs that may have used it.
