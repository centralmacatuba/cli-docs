# Troubleshooting

## The CLI does not start
- Confirm Node.js 22.22.2 or later.
- Reinstall the package with the package manager you used.
- Run `cm doctor`.
- Check that the `cm` executable is on your PATH.

## An integration does not respond
- Run the corresponding `verify` command when available.
- Confirm connectivity and DNS.
- Check whether the remote service is operational.
- Distinguish local failures from HTTP/authorization errors.

## Authentication error
- Run `cm id status`.
- Sign in again with `cm id login`.
- Confirm that the account has permission to access the resource.
- Never share tokens to make troubleshooting easier.

## Invalid configuration

```sh
cm config validate
cm config list
cm config path
cm doctor
```

When opening an issue, include the CLI version, operating system, command (without secrets), and a sanitized error message.
