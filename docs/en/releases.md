# Release history

This page tracks CLI evolution and identifies the published version described by this documentation.

## Documented version

| Field | Value |
| --- | --- |
| Package | `@centralmacatuba/cli` |
| Documented version | `0.1.5` |
| Status | Published on npm and GitHub Packages (`latest: 0.1.5`) |
| Published | `0.1.0` on 2026-12-14 at 15:36 BRT; `0.1.1` on 2026-12-14 at 16:32 BRT; `0.1.2` on 2026-12-19 at 15:18 BRT; `0.1.3` on 2026-12-19 at 22:44 BRT; `0.1.4` on 2026-12-20 at 10:58 BRT; `0.1.5` on 2026-12-20 at 19:54 BRT |
| Repository | [centralmacatuba/cli](https://github.com/centralmacatuba/cli) |
| Reference branch | `principal` |
| Reference commit | `1b7145855a91e808ddbcbe53231de9d66d36b178` |

## Included changes

The implementation was developed in PRs #1–#4 and merged into the CLI repository's `principal` branch; `0.1.1` updates runtime dependencies (commander 15 and @inquirer/prompts 9) on top of `0.1.0`, `0.1.2` configures the official CM ID client, `0.1.3` adds `--return blob|url` to the calendar command, `0.1.4` fixes CM ID ID Token validation to ES256, and `0.1.5` migrates status reading to the `@centralmacatuba/status` SDK (below).

- [PR #1 — CLI foundation](https://github.com/centralmacatuba/cli/pull/1): executables, configuration, public API, CM ID, and local credential vault.
- [PR #2 — Operational command groups](https://github.com/centralmacatuba/cli/pull/2): aggregated status, HOST, Mcraft, monitoring, completion, and updates.
- [PR #3 — Wiki and Forum](https://github.com/centralmacatuba/cli/pull/3): public read-only queries and contextual completion.
- [PR #4 — Verification and maintenance](https://github.com/centralmacatuba/cli/pull/4): `monitor verify`, Network search, integration inventory, safe repair, configuration inspection, and `version`.
- [PR #18 — Official CM ID client](https://github.com/centralmacatuba/cli/pull/18): the default `client_id` is now the generated ID of the client registered in CM ID (`mBsfwLdpVGOtFgIKeRrAuTHhlGRzGgAN`, no predefined client_id), default scope `openid profile offline_access`, and a clear unavailability message when CM ID does not respond.
- [PR #20 — `--return blob|url` for the calendar](https://github.com/centralmacatuba/cli/pull/20): `cm api calendario generate --return url` returns the `{ano, formato, url}` JSON with the file's public R2 URL (`pdf`/`png` only); without the option, the `blob` default saves the file as before. The `@centralmacatuba/api` SDK is now pinned to the exact `0.1.1` version.
- [PR #22 — ES256 validation of CM ID ID Tokens](https://github.com/centralmacatuba/cli/pull/22): CM ID switched ID Token signing from EdDSA to ES256; the CLI now validates **ES256 via JWKS**, checking `id_token_signing_alg_values_supported` from discovery. **Anyone using CM ID login should update to 0.1.4** — versions up to 0.1.3 fail to validate the new tokens.
- [PR #24 — Migration to `@centralmacatuba/status@0.1.0`](https://github.com/centralmacatuba/cli/pull/24): the `status` and `monitor` commands now read the public sources through the status SDK (exact `0.1.0` pin). Output exposes `stateSince` (since when the service has been in its current state) and the `disabled` state for intentionally disabled monitors, without marking them stale; Upptime history age alone no longer turns a stable service `unknown`.

## Versioning policy

This site follows the published version identified above. When a new version line ships, each published version may receive an immutable documentation copy in a versioned directory (for example, `versions/0.1.x/`) while the site keeps a separate Latest version.
