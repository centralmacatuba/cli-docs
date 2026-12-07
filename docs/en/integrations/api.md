# Central Macatuba API and SDK

The CLI prioritizes the official `@centralmacatuba/api` package for API contracts and services, avoiding duplicate HTTP clients and business logic.

- OpenAPI contracts and the SDK are the technical source of truth.
- The API is authoritative for authentication, authorization, and validation.
- Public commands work without login when the endpoint is public.
- The CLI does not expose private API endpoints in this snapshot; CM ID login does not authorize API requests.
- Do not invent routes or infer undocumented operations.

> **Installation requirement:** in the documented snapshot, `@centralmacatuba/api` has not yet been published to npm. The `cm api` commands require this package to be installed in the same environment as the CLI. There is no public installation command yet; contact the maintainers for the approved distribution channel before using these commands.

```sh
cm api health
cm api services
cm api services search <term>
```

Run `cm api --help` to see the resources and operations available in your installed version.
