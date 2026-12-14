# Integrations

The CLI uses isolated adapters to query ecosystem services. Each integration follows the source service's contracts, limits, and authorization rules.

| Integration | Purpose | Authentication and access | Details |
| --- | --- | --- | --- |
| Central Macatuba API / SDK | Public data and services | Anonymous public queries; the private API is not exposed or authorized through CM ID. The `@centralmacatuba/api@0.1.0` SDK is published on npm as a regular CLI dependency. | [API and SDK](/en/integrations/api) |
| CM ID | CLI identity and session | OAuth 2.0 Device Authorization / OIDC sign-in; does not grant private API access. | [CM ID](/en/integrations/cm-id) |
| HOST | Exposed operational status | Public, read-only Upptime configuration/history and public health checks. No credentials required. | [HOST](/en/integrations/host) |
| Monitor | Uptime, services, and incidents | Public JSON status, history, and incident documents. No credentials required. | [Monitor](/en/integrations/monitor) |
| Mcraft | Game network and services | Public, read-only queries. No Mcraft command requires credentials. | [Mcraft](/en/integrations/mcraft) |
| Wiki | Page and category lookup | Public, anonymous read-only access. | [Wiki and Forum](/en/integrations/community) |
| Forum | Category and topic lookup | Public, anonymous read-only access. | [Wiki and Forum](/en/integrations/community) |

Availability depends on the installed CLI version and source services. The CLI does not bypass authentication or authorization.