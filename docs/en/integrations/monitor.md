# Monitor

The Monitor integration reads the public JSON documents published by the WebSocket Monitor repository/site.

## Sources and authentication

- `data/status.json`
- `data/history.json`
- `data/incidents.json`

All three documents are public and read-only. The CLI sends no credentials and does not require CM ID sign-in.

## Commands

```sh
cm monitor status
cm monitor services
cm monitor incidents
cm monitor history
cm monitor verify
```

`monitor verify` fetches all three documents in parallel, validates their basic contracts, and requires `generatedAt` to be no more than 45 minutes old. Network failures, schema mismatches, or stale data produce a non-zero exit code. The `core`, `host`, and `mcraft` groups are derived from monitors published by the Upptime repositories; missing data is never interpreted as availability. Since 0.1.5, this reading goes through the `@centralmacatuba/status@0.1.0` SDK: services expose `stateSince`, intentionally disabled monitors appear as `disabled` (not marked stale), and Upptime history age alone does not produce `unknown`.
