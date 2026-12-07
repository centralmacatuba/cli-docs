# Central Macatuba API and SDK

The CLI prioritizes the official `@centralmacatuba/api` package for API contracts and services, avoiding duplicate HTTP clients and business logic.

- OpenAPI contracts and the SDK are the technical source of truth.
- The API is authoritative for authentication, authorization, and validation.
- Public commands work without login when the endpoint is public.
- Private endpoints require a session and appropriate permissions.
- Do not invent routes or infer undocumented operations.

```sh
cm api health
cm api services
cm api services search <term>
```

Run `cm api --help` to see the resources and operations available in your installed version.
