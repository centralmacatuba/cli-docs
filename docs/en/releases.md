# Release history

This page tracks CLI evolution and identifies the implementation snapshot described by this documentation.

## Documented snapshot

| Field | Value |
| --- | --- |
| Package | `@centralmacatuba/cli` |
| Declared version | `0.1.0` |
| Status | In development; not a published release |
| Repository | [centralmacatuba/cli](https://github.com/centralmacatuba/cli) |
| Reference branch | `feat/monitor-verify-network-search` |
| Reference commit | `cec4aee04fe52edacd433fe9976e6a8e7f9f9ce8` |

## Included changes

- [PR #1 — CLI foundation](https://github.com/centralmacatuba/cli/pull/1): executables, configuration, public API, CM ID, and local credential vault.
- [PR #2 — Operational command groups](https://github.com/centralmacatuba/cli/pull/2): aggregated status, HOST, Mcraft, monitoring, completion, and updates.
- [PR #3 — Wiki and Forum](https://github.com/centralmacatuba/cli/pull/3): public read-only queries and contextual completion.
- [PR #4 — Verification and maintenance](https://github.com/centralmacatuba/cli/pull/4): `monitor verify`, Network search, integration inventory, safe repair, configuration inspection, and `version`.

## Versioning policy

Until the CLI has a published release, this site follows the development snapshot identified above. After the first release, each published version will receive an immutable documentation copy in a versioned directory (for example, `versions/0.1.x/`) while the site keeps a separate Latest version. Do not treat the `0.1.0` value in `package.json` as proof of a completed npm publication.
