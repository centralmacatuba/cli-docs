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
```

The monitor group reads the WebSocket Monitor. The current implementation does not provide `cm monitor verify`.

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
