# Contributing to Relay

Thanks for considering a contribution.

## Before you begin

- For substantial changes, open an issue to discuss scope first.
- Keep changes focused and reviewable.
- Avoid adding credentials, private data, generated binaries or secrets.
- Do not introduce arbitrary code execution in the API process.
- Treat external integrations and AI tools as security-sensitive.

## Development

Requirements: Node.js 22+ and pnpm 10.

```bash
pnpm install
pnpm dev
pnpm check
pnpm test
pnpm build
```

Run checks relevant to your change and describe what you ran in your pull request. Do not claim checks passed if they were not run.

## Pull requests

Include what changed and why, tests or verification performed, limitations or follow-up work, and security impact (especially for API, credentials, integrations, networking or execution behavior).

## Style

Prefer readable TypeScript, explicit types, small modules, clear validation and tests for behavior. Avoid unnecessary dependencies.
