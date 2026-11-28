# Relay

**Build, connect, and automate anything.**

Relay is an open-source, self-hostable workflow automation platform designed around a visual node editor, extensible integrations, custom code steps, and AI-assisted workflows.

> Early-stage project: Relay is currently a foundation and roadmap, not a production-ready automation engine.

## Vision
- Visual, node-based workflow authoring.
- Extensible integration and trigger/action catalog.
- TypeScript/JavaScript and Python code steps (sandboxing is a design requirement).
- AI workflow building blocks with configurable model providers.
- Reliable execution: retries, logs, timeouts, idempotency and durable state.
- Self-hosting with Docker.
- User-owned data and credentials.

## Proposed stack
- TypeScript and Node.js for backend services and shared packages.
- React for the editor UI; a graph-editor library will be evaluated.
- PostgreSQL for durable workflow and execution state.
- Redis for queue/cache needs, subject to architecture validation.
- Docker Compose for local and self-hosted deployment.

## Status
See [Architecture](docs/ARCHITECTURE.md) and [Roadmap](docs/ROADMAP.md). The project is in its foundation phase. Features listed in the vision are planned, not implemented yet.

## Development
The initial scaffold and development instructions will be added as the stack is validated. Avoid running untrusted workflow code directly in the main server process.

## License
MIT (see LICENSE).
