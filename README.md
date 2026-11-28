<div align="center">

# RELAY

### The open-source foundation for workflows that move work forward.

**Design workflows visually. Connect systems. Build automation that you can own.**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Status: Experimental](https://img.shields.io/badge/status-experimental-orange.svg)](docs/MVP.md)
[![TypeScript](https://img.shields.io/badge/TypeScript-first-3178C6.svg)](https://www.typescriptlang.org/)

Relay is an early-stage, open-source workflow automation project exploring a developer-friendly, visual way to connect logic and services—with a path toward extensible integrations, AI-assisted workflows and self-hosting.

[Architecture](docs/ARCHITECTURE.md) · [Roadmap](docs/ROADMAP.md) · [Security](docs/SECURITY.md) · [Contributing](CONTRIBUTING.md)

</div>

---

> **Honest project status:** Relay is an experimental prototype, not a production automation platform. This repository currently includes a small React Flow editor and a limited TypeScript execution API. Authentication, persistence, integrations, credential management, sandboxed code execution and production hardening are not implemented.

## Why Relay?

Automation should be understandable, adaptable and under the operator's control. Relay's long-term direction is to bring visual workflows and programmable building blocks together in a platform that can be self-hosted and extended.

- **Visual by default.** Compose and understand workflow graphs without needing to write every step from scratch.
- **Programmable when needed.** The design aims to make room for custom logic and developer-level control.
- **Extensible by design.** A connector SDK and community integrations are planned—not yet available.
- **AI-aware, not AI-only.** AI nodes, tools and agent workflows are planned as optional components.
- **Self-hosting as a goal.** The roadmap prioritizes operator control and deployment transparency.
- **Built in the open.** Architecture, trade-offs, limitations and development milestones belong in the repository.

## Prototype snapshot

| Capability | Current status |
|---|---|
| React Flow canvas | Implemented as an early UI prototype |
| Move and connect nodes | Available in the editor |
| Built-in start, text and join nodes | Supported by the prototype executor |
| Workflow graph validation | Basic validation and cycle detection |
| Execute graph through API | Prototype endpoint |
| Execution output display | Basic output panel |
| Workflow save/load | Not implemented |
| Workflow persistence | Not implemented |
| Authentication / teams | Not implemented |
| Credentials / secret vault | Not implemented |
| Integration catalog | Not implemented |
| Triggers / scheduling | Not implemented |
| Custom JavaScript / Python sandbox | Not implemented |
| AI agents / AI nodes | Not implemented |
| Production deployment security | Not implemented |

## Architecture direction

The proposed architecture is modular and evolves as implementation and review shape the project.

```mermaid
flowchart TD
  A[Visual workflow editor] --> B[Workflow definition]
  B --> C[Validation and workflow core]
  C --> D[Execution service]
  D --> E[Built-in and future integration nodes]
  D --> F[Future isolated workers]
  D --> G[Run state and observability]
  H[Future credential service] -. planned .-> E
  I[Future AI provider layer] -. planned .-> E
```

The diagram describes the intended direction; several components are roadmap items. See [Architecture](docs/ARCHITECTURE.md).

## Run the prototype locally

### Requirements

- Node.js 22 or later
- pnpm 10
- Git

### Start

```bash
git clone https://github.com/zayeralam/Relay.git
cd Relay
pnpm install
pnpm dev
```

The workspace scripts start the API and web development servers. Open the Vite URL printed in your terminal—typically `http://localhost:5173`.

The API health endpoint is typically:

```
http://localhost:3001/health
```

### Start services individually

```bash
pnpm --filter @relay/api dev
pnpm --filter @relay/web dev
```

Run these in separate terminals.

### Available workspace checks

```bash
pnpm check
pnpm test
pnpm build
```

These commands are provided as development checks. They have not yet been verified in a clean environment for this README update; consult CI results and report issues if any command fails.

## How the prototype executor works

The current prototype recognizes three built-in node types:

- **start** — emits the configured value, or `null`.
- **text** — emits a configured string.
- **concat** — combines upstream outputs in edge order, using a configured separator.

Before execution, the engine performs basic graph checks, including duplicate IDs, unknown edge endpoints, self-loops and cycles. This is a small demonstrator—not a complete workflow runtime.

API endpoints:

| Method | Path | Purpose |
|---|---|---|
| GET | `/health` | Health response |
| POST | `/execute` | Execute a workflow graph |

## Security

Security is a design requirement, not a badge or a marketing claim.

The prototype currently has **no authentication, authorization, credential vault, durable job isolation or production abuse protections**. Do not expose it to the public internet, use real credentials, or process sensitive data.

Before arbitrary code execution is introduced, it must be isolated from the API and host environment with resource limits, controlled network and filesystem access, and explicit secret isolation. See [Security notes](docs/SECURITY.md).

## Roadmap

1. **Workflow foundations** — editor interactions, schemas, validation, save/load and workflow versions.
2. **Execution reliability** — durable state, queue, logs, cancellation, retries and idempotency.
3. **Integration framework** — connector contracts, typed schemas, authentication design and tests.
4. **Secure code execution** — separate sandboxed runtimes, resource limits and policy controls.
5. **AI workflows** — optional model integrations, structured outputs, tools, guardrails and approval steps.
6. **Self-hosting** — documented deployment, configuration, backups, upgrade paths and hardening.

Milestones are goals, not existing capabilities. The [roadmap](docs/ROADMAP.md) and quality gates track progress.

## Contributing

Relay welcomes thoughtful feedback, issue reports and contributions as the project develops. Please read [CONTRIBUTING.md](CONTRIBUTING.md) and the security guidance before submitting changes.

## License

Relay is released under the [MIT License](LICENSE).

<div align="center">

**Relay** · Open workflows. Your infrastructure. Your control.

</div>
