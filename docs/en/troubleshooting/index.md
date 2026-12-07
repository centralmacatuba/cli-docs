# Troubleshooting

## CLI does not start
Check that Node.js 22.22.2 or newer is installed, reinstall the package, run `cm doctor`, and confirm the executable is on your PATH.

## An integration is unavailable
Run its `verify` command when available, check DNS and connectivity, and confirm the remote service is operational.

## Authentication failed
Check `cm id status`, authenticate again with `cm id login`, and verify that the account is authorized for the requested resource.

When reporting an issue, include the CLI version, operating system, sanitized command, and error message. Never include tokens or secrets.
