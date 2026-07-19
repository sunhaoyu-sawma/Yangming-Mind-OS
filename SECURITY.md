# Security Policy

## Supported versions

| Version | Supported |
| --- | --- |
| Latest release | Yes |
| `main` | Best effort |
| Archived v0 documents | No |

## What counts as a security or privacy issue

- Credentials, tokens, private notes, personal identifiers, or confidential records committed to the repository
- Unsafe automation permissions or dependency vulnerabilities affecting the documentation build
- A workflow that could expose untrusted pull-request secrets
- A published example or screenshot that identifies a real person without consent

## Reporting

Use GitHub's **Security → Report a vulnerability** flow when it is available. Include the affected file or workflow, impact, reproduction details, and a safe remediation idea.

If private reporting is not enabled, open a public Issue containing only a sanitized description and ask the maintainer to establish a private channel. Do not paste a secret, private journal, personal identifier, exploit payload, or confidential screenshot into an Issue.

## Response targets

- Acknowledge a valid report within 7 days.
- Remove exposed sensitive material from the current tree as soon as practical.
- Rotate credentials outside Git when exposure is possible; deleting a file from the latest commit is not sufficient.
- Publish a clear advisory or changelog entry when users need to act.

## User safety

The repository contains reflective worksheets, not medical, mental-health, legal, financial, or crisis services. Do not include private user entries in bug reports or examples.
