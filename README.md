# Relay

<p align="center">
  <strong>Automate the work. Own the workflow.</strong><br/>
  An open-source foundation for visual, extensible, self-hostable workflow automation.
</p>

<p align="center">
  <a href="https://github.com/zayeralam/Relay">Repository</a> ·
  <a href="docs/ARCHITECTURE.md">Architecture</a> ·
  <a href="docs/ROADMAP.md">Roadmap</a> ·
  <a href="docs/SECURITY.md">Security</a>
</p>

---

Relay is an early-stage workflow automation project exploring a developer-friendly way to compose tasks, services and logic into workflows. The long-term vision is a visual builder backed by a dependable execution core, a modular integration ecosystem, programmable steps and optional AI capabilities—without giving up control over deployment or data.

> **Honest project status:** Relay is a prototype, not a production automation platform. This repository currently includes a small React Flow editor, a TypeScript API, and a limited executor for built-in nodes. Several capabilities described in the vision are planned, not implemented.

## What Relay is aiming to be

- **Visual by default:** compose workflows on a graph canvas.
- **Extensible:** integrations should be built and maintained as modular packages.
- **Programmable:** custom steps are a goal, with security isolation required before they are offered.
- **AI-capable:** model and tool workflows are planned as optional building blocks.
- **Self-hostable:** deployment and data ownership are central design goals.
- **Observable and dependable:** runs, logs, retries and lifecycle controls are roadmap requirements.

## Prototype today

| Component | Current state |
|---|---|
| Graph canvas | React Flow canvas; move and connect starter nodes |
| API | Basic Node.js HTTP API |
| Built-in execution | Start, text and concat operations |
| Graph checks | IDs, references and cycle detection |
| Run output | API response; simple UI display |
| Tests | Small engine test suite |
| Storage | Not implemented |
| Authentication | Not implemented |
| Integration catalog | Not implemented |
| Custom code sandbox | Not implemented |
| AI / agent nodes | Not implemented |
| Production hardening | Not complete |

## Quick start

### Prerequisites

- Node.js **22 or newer**
- pnpm **10**
- Git

### Install

```bash
git clone https://github.com/zayeralam/Relay.git
cd Relay
pnpm install
```

### Run the development apps

```bash
pnpm dev
```

The frontend and API start in parallel. Vite normally serves the frontend at [http://localhost:5173](http://localhost:5173); the API uses port **3001**.

If the combined command is inconvenient, start each app separately in different terminals:

```bash
pnpm --filter @relay/api dev
pnpm --filter @relay/web dev
```

### Health check

Open [http://localhost:3001/health](http://localhost:3001/health). A healthy development API responds with a JSON status.

### Verify the code

```bash
pnpm check
pnpm test
pnpm build
```

> These commands are intended verification steps. They have not been confirmed to pass in this environment; run them locally before relying on the prototype.

## How the current executor works

The prototype supports a deliberately small set of built-in node operations:

- **start:** emits configured `data.value` (or null).
- **text:** emits configured `data.text`.
- **concat:** joins upstream values in edge order using configured `data.separator`.

The executor validates the graph, calculates a topological execution order and rejects cycles. It is not yet a general-purpose workflow engine.

### API

- `GET /health` — development health response.
- `POST /execute` — accepts a workflow graph and returns execution outputs.

Example request:

```json
{
  "nodes": [
    { "id": "first", "type": "text", "data": { "text": "Hello" } },
    { "id": "second", "type": "text", "data": { "text": "Relay" } },
    { "id": "join", "type": "concat", "data": { "separator": " " } }
  ],
  "edges": [
    { "source": "first", "target": "join" },
    { "source": "second", "target": "join" }
  ]
}
```

The API returns outputs and the execution order. This endpoint is experimental and is not authenticated.

## Design direction

Relay's proposed architecture separates concerns rather than tying everything to one process:

1. **Editor** — graph editing, configuration and validation feedback.
2. **API** — workflow management, permissions and run requests.
3. **Workflow core** — schema, graph validation and execution semantics.
4. **Execution workers** — isolated and observable job execution.
5. **Connector SDK** — typed actions, triggers, credential requirements and tests.
6. **Sandboxed code runtime** — isolated JS/TS and Python execution, if implemented.
7. **AI layer** — optional model providers, structured outputs and controlled tools.
8. **Persistence and deployment** — durable storage, backup/restore and self-hosted operations.

This is a design proposal. Refer to [Architecture](docs/ARCHITECTURE.md) for details.

## Security

Workflow automation can handle sensitive credentials and interact with external systems. Security is a prerequisite, not a feature to bolt on later.

**Do not expose this prototype to the public internet or use it with production secrets or sensitive data.** It currently lacks authentication, authorization, credential management, durable execution, sandboxing and production-grade abuse controls.

The future code execution design must use an isolated boundary with explicit resource limits, network and filesystem policies, and secret isolation. Arbitrary code must not run inside the API process.

Read [Security notes](docs/SECURITY.md) and [Security policy](SECURITY.md).

## Roadmap

- [ ] Workflow editor usability and node configuration
- [ ] Save/load workflow definitions
- [ ] Versioned workflow schema
- [ ] Durable execution and run history
- [ ] Queue, retries, timeout and cancellation
- [ ] Authentication and authorization
- [ ] Credential vault and audit events
- [ ] Connector SDK and initial integrations
- [ ] Sandboxed code runtime
- [ ] AI workflow nodes and tool controls
- [ ] Self-hosted deployment, backups and upgrades
- [ ] Security review and release-quality tests

See [Roadmap](docs/ROADMAP.md). Roadmap items are goals, not implemented capabilities.

## Contributing

Contributions, feedback and careful reviews are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request. For vulnerability reports, follow [SECURITY.md](SECURITY.md).

## License

Relay is released under the [MIT License](LICENSE).

---

<p align="center">
  <sub>Relay is being built in the open. The goal is to earn reliability through review, tests and transparent progress—not claims.</sub>
</p>
