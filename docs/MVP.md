# MVP behavior and limitations

## Built-in node types

- `start`: emits configured `data.value`, or null.
- `text`: emits `data.text` as a string.
- `concat`: combines upstream node outputs in edge-list order, using `data.separator`.

## Validation

The engine checks node IDs, supported types, unknown edge endpoints, and self-loops. Execution uses a topological sort and rejects cycles. This is a prototype, not a full workflow specification.

## API

- `GET /health`: basic health response.
- `POST /execute`: executes JSON workflow with `nodes` and `edges`.

## Not yet implemented

Persistence, accounts, credentials, integrations, triggers, scheduling, code execution, AI providers, worker isolation, rate limiting, authentication, and production hardening.

Do not deploy the API publicly in its current state.
