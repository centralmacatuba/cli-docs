# HOST and monitoring

## HOST

```sh
cm host --help
cm host status
cm host doctor
cm host api health
```

HOST commands query public status and API health. They do not provide administrative access to the hosting platform.

## Monitor

```sh
cm monitor --help
cm monitor status
cm monitor services
cm monitor incidents
cm monitor history
cm monitor verify
```

`monitor verify` fetches the public `status`, `history`, and `incidents` documents in parallel. It validates their structure and `generatedAt`; missing, invalid, future-dated, or older-than-45-minute documents cause a non-zero exit code.

## Aggregated status

```sh
cm status --help
cm status
cm status --group core
cm status --group host
cm status --group mcraft
cm status --group all
cm status --filter <term>
```

Select the group with `--group`, not a positional argument. Accepted values are `all`, `core`, `host`, and `mcraft`.
