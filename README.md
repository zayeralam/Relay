# Relay

<p align="center">
  <img src="assets/relay-flow-tour.svg" width="100%" alt="Animated conceptual Relay workflow diagram"/>
</p>
<p align="center"><strong>A small, inspectable workflow-automation prototype — built around a visual graph and a TypeScript execution core.</strong></p>

<p align="center">
<a href="https://github.com/zayeralam/Relay">Source</a> · <a href="docs/MVP.md">MVP behavior</a> · <a href="docs/ARCHITECTURE.md">Architecture</a> · <a href="docs/ROADMAP.md">Roadmap</a> · <a href="SECURITY.md">Security</a>
</p>

> **Status: experimental MVP.** This repository is not a production automation platform. The diagram below is illustrative artwork, not a screenshot or recorded demo. Some editor improvements are proposed in open pull requests and are not yet on `main`.

## What Relay currently is

Relay explores the basic mechanics of defining and executing a directed workflow graph. The current core supports a small set of built-in operations, validates graph structure, orders work topologically, and returns node outputs.

It is **not yet** a hosted service, integration marketplace, agent platform, or secure arbitrary-code runner.

## Visual tour

<p align="center"><img src="assets/relay-flow-tour.svg" width="100%" alt="Animated workflow diagram showing Start, Text, and Join"/></p>

The artwork animates the flow between three illustrative nodes. It is intentionally labeled as conceptual so it is not mistaken for a capture of the application.

### Product video

No genuine, verified recording of Relay running is currently available in the repository. We do not embed fabricated product footage or unrelated clips. A screen recording should be added after the app has been run and tested locally; the demo should show node editing, connecting nodes, execution output, and import/export if those features are verified in the recorded build.

## Current implementation on `main`

| Area | What the code currently supports |
|---|---|
| Workflow model | Nodes and directed edges in JSON |
| Built-in `start` | Emits configured primitive value, or null |
| Built-in `text` | Emits configured text string |
| Built-in `concat` | Joins upstream outputs using a configured separator |
| Validation | IDs, supported node types, edge references, self-loops, duplicate edges and input limits |
| Graph ordering | Topological ordering; cycle detection |
| API | `GET /health` and `POST /execute` |
| API body handling | JSON content-type, 1 MB request limit and request timeout |
| API binding | Development server binds to loopback address |
| Editor additions | Improvements exist in open PRs; verify branch/PR status before treating as merged |

## How Relay works — end to end

### 1. Represent the workflow

A workflow is sent as JSON with two arrays:

- `nodes`: node ID, supported type and optional data.
- `edges`: links between node IDs, with a source and target.

Example:

```json
{
  "nodes": [
    {"id": "source", "type": "start", "data": {"value": "Hello"}},
    {"id": "word", "type": "text", "data": {"text": "Relay"}},
    {"id": "join", "type": "concat", "data": {"separator": " "}}
  ],
  "edges": [
    {"source": "source", "target": "join"},
    {"source": "word", "target": "join"}
  ]
}
```

### 2. Validate input

The engine checks that the workflow is structurally valid before execution. Current checks include:

- The workflow is an object with node and edge arrays.
- Limits are applied to graph size.
- Node IDs are valid and unique.
- Node types are among the supported built-ins.
- Node data is an object and relevant values have expected types and size bounds.
- Edge endpoints reference known node IDs.
- Self-loops and duplicate edges are rejected.

### 3. Determine execution order

Relay uses a topological sort (Kahn's algorithm) to order nodes. Nodes with no incoming edges enter the initial queue; each completed node reduces the incoming-edge count of its downstream nodes. Nodes become eligible when their remaining incoming-edge count reaches zero.

If the algorithm cannot order every node, the graph contains a cycle and execution is rejected.

### 4. Execute built-in operations

- **Start:** emits `data.value`, defaulting to null.
- **Text:** emits the configured text as a string.
- **Join:** gathers upstream values in the workflow edge-array order and joins them using `data.separator`.

There is no arbitrary user code execution, connector dispatch, AI invocation, or scheduling in the current engine.

### 5. Return results

The execution response includes:

- `outputs`: output value keyed by node ID.
- `order`: topological execution order.

### 6. HTTP interface

The development API currently exposes:

| Endpoint | Purpose |
|---|---|
| `GET /health` | Returns a basic service health response |
| `POST /execute` | Validates and executes the supplied workflow |

The execution request uses JSON and is subject to body-size and timeout controls. The API is bound to `127.0.0.1` in the current development setup.

## Run locally

### Prerequisites

- Node.js 22 or newer
- pnpm 10 (the package manager declared by this repository)

### Setup

```bash
git clone https://github.com/zayeralam/Relay.git
cd Relay
pnpm install
pnpm dev
```

This command starts the API and web development processes as configured by the workspace. The API defaults to port 3001; the frontend development server is typically available on port 5173. **These steps are documented, not independently verified in this README update.**

### Run checks

```bash
pnpm check
pnpm test
pnpm build
```

Run the commands locally and inspect their exit codes before relying on the result. CI results are linked from the Actions tab.

## Limitations and security boundaries

- No production authentication or authorization.
- No credential vault or secret rotation.
- No durable server-side workflow storage or execution history.
- No job queue, worker pool, retries or cancellation system.
- No connector catalog or external service actions.
- No sandbox for arbitrary code (and no arbitrary-code feature should be assumed).
- No production deployment, backup or upgrade guarantees.
- The prototype is not independently security-audited.

**Do not expose it to the public internet or use production credentials or sensitive data.** See [SECURITY.md](SECURITY.md) and [docs/SECURITY.md](docs/SECURITY.md).

## Roadmap

The roadmap is aspirational and does not imply these capabilities are present. See [docs/ROADMAP.md](docs/ROADMAP.md) for the maintained list.

## Contributing

Issues, code reviews and contributions are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT.
