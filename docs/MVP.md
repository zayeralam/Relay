# MVP behavior and limitations

## Built-in node types

- `start`: emits configured `data.value`, or null.
- `text`: emits `data.text` as a string.
- `concat`: combines upstream node outputs in edge-list order, using `data.separator`.

## Workflow document format

New editor saves, JSON exports and execution requests include `schemaVersion: 1`. The API rejects explicitly supplied unsupported versions. For backward compatibility, it continues to accept legacy documents that omit `schemaVersion`; the editor upgrades those documents to version 1 when it next saves or exports them. A future incompatible format must use a new version and an explicit migration rather than silently changing version 1 semantics.

## Validation

The engine checks node IDs, supported types, node data, unknown edge endpoints, duplicate edges and self-loops. Execution uses a topological sort and rejects cycles. This is a prototype, not a full workflow specification.

## API

- `GET /health`: basic health response.
- `POST /execute`: executes JSON workflow with `nodes` and `edges`.
- Requests must use `Content-Type: application/json` and stay within the API's 1 MB body limit.
- The development server binds to loopback (`127.0.0.1`); it is not intended to be exposed to a network.
- The current endpoint has no authentication, rate limiting, persistence, or durable job handling. Treat it as local experimentation only.

## Editor controls

- Add built-in Start, Text and Join nodes from the toolbar.
- Select nodes to edit their labels and values or separators; delete selected nodes.
- Import and export workflow JSON files.
- Clear the canvas.

These are client-side editor controls; workflows are not stored server-side.

## Not yet implemented

Persistence, accounts, credentials, integrations, triggers, scheduling, code execution, AI providers, worker isolation, rate limiting, authentication, and production hardening.

Do not deploy the API publicly in its current state.
