# Contributing to Relay

Thank you for considering a contribution.

## Current project status

Relay is experimental. Please read the README and roadmap before proposing features. Do not assume planned capabilities already exist.

## Contribution process

1. Open or comment on an issue to discuss substantial changes before investing in implementation.
2. Create a branch from the active development branch.
3. Keep pull requests focused and explain behavior, limitations and test coverage.
4. Run the available checks when possible: `pnpm check`, `pnpm test`, and `pnpm build`.
5. Include documentation updates for user-visible changes.

## Security-sensitive changes

Do not introduce arbitrary code execution into the API process. Do not commit secrets, credentials, personal data, or real environment files. Code execution, credentials, networking, and AI tool permissions require threat-model review.

## Style

- TypeScript for the current workspace.
- Prefer clear types and small modules.
- Include tests for engine behavior and edge cases.
- Document assumptions instead of silently making them.

## Pull requests

A PR should describe:
- What changed and why.
- How it was tested (include commands and actual results).
- Known limitations and security implications.
