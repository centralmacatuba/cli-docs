# HOST

The HOST integration provides public, read-only queries about exposed operational status.

## Sources and authentication

- Reads the public `.upptimerc.yml` files from `centralmacatuba/status` and `centralmacatuba/status-host`.
- Dynamically discovers active monitors in the `sites` property.
- Queries the corresponding public `history/<slug>.yml` files.
- `host status` and `host doctor` require no token, CM ID login, or HMAC secret. The `host api health` subcommand uses the `@centralmacatuba/api` SDK and requires that package to be available in the same CLI environment.
- New monitors appear after their configuration and public history are published.

## Commands

```sh
cm host status
cm host doctor
cm host api health
```

The HOST group exposes status and health checks only. The CLI does not administer accounts, hosting, or private configuration. The web application's OIDC login does not provide a native CLI administration session; the HMAC Admin API is server-to-server and its secret must not be distributed to users.

Availability depends on the public status repositories and files.
