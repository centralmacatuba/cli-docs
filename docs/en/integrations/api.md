# Central Macatuba API and SDK

The CLI prioritizes the official `@centralmacatuba/api` package for API contracts and services, avoiding duplicate HTTP clients and business logic.

- OpenAPI contracts and the SDK are the technical source of truth.
- The API is authoritative for authentication, authorization, and validation.
- Public commands work without login when the endpoint is public.
- The CLI does not expose private API endpoints; CM ID login does not authorize API requests.
- Do not invent routes or infer undocumented operations.

> **Installation:** [`@centralmacatuba/api@0.1.0`](https://www.npmjs.com/package/@centralmacatuba/api) is published on npm as a regular CLI dependency — installing the CLI alone is enough. To use the SDK directly, install it with `npm install @centralmacatuba/api`.

```sh
cm api health
cm api services
cm api services search <term>
```

Run `cm api --help` to see the resources and operations available in your installed version. The `sos` resource only lists public alerts: SOS is not an emergency service and does not receive emergency calls — in an emergency in Brazil, call 190, 193, or 192.
