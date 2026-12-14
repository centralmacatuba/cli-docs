# Release history

This page tracks CLI evolution and identifies the published version described by this documentation.

## Documented version

| Field | Value |
| --- | --- |
| Package | `@centralmacatuba/cli` |
| Documented version | `0.1.1` |
| Status | Published on npm and GitHub Packages (`latest: 0.1.1`) |
| Published | `0.1.0` on 2026-12-14 at 15:36 BRT; `0.1.1` on 2026-12-14 at 16:32 BRT |
| Repository | [centralmacatuba/cli](https://github.com/centralmacatuba/cli) |
| Reference branch | `principal` |
| Reference commit | `387be8142ff150e8681f937ccaedee4432b2327f` |

## Included changes

The implementation was developed in PRs #1–#4 and merged into the CLI repository's `principal` branch; `0.1.1` updates runtime dependencies (commander 15 and @inquirer/prompts 9) on top of `0.1.0`.

- [PR #1 — CLI foundation](https://github.com/centralmacatuba/cli/pull/1): executables, configuration, public API, CM ID, and local credential vault.
- [PR #2 — Operational command groups](https://github.com/centralmacatuba/cli/pull/2): aggregated status, HOST, Mcraft, monitoring, completion, and updates.
- [PR #3 — Wiki and Forum](https://github.com/centralmacatuba/cli/pull/3): public read-only queries and contextual completion.
- [PR #4 — Verification and maintenance](https://github.com/centralmacatuba/cli/pull/4): `monitor verify`, Network search, integration inventory, safe repair, configuration inspection, and `version`.

## Versioning policy

This site follows the published version identified above. When a new version line ships, each published version may receive an immutable documentation copy in a versioned directory (for example, `versions/0.1.x/`) while the site keeps a separate Latest version.
