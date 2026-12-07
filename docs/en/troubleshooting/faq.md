# Frequently asked questions

## What is the executable name?
`centralmacatuba` is the full executable name; `cm` is its short alias.

## Do I need to log in?
No. CM ID provides identity and a CLI session, but it does not authorize access to the private API. In this documented snapshot, the CLI exposes no private API operations that signing in would enable.

## Does the CLI modify remote data?
The documented integrations are predominantly read-only. Any remote write operation must be clearly identified in the command help.

## How do I check what my version supports?
Run `cm --help` and `cm <group> --help`. The installed binary's help is authoritative for that version.

## Where can I report an issue?
Open an issue at https://github.com/centralmacatuba/cli/issues. Remove tokens, personal data, and sensitive information first.
