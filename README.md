# Relay

**Build, connect, and automate anything.**

Relay is an open-source, self-hostable workflow automation project. Its goal is to combine a visual workflow editor, extensible integrations, programmable steps and AI-assisted workflows.

> Status: early MVP. The current prototype contains a basic graph editor and a deliberately limited built-in execution engine. It is not production-ready.

## MVP currently on this branch

- React canvas using React Flow: move nodes and connect edges.
- Minimal TypeScript API.
- Built-in workflow executor with cycle and reference validation.
- Text and concatenation nodes, plus start nodes.
- Basic engine tests.
- Development dependencies in Docker Compose (PostgreSQL and Redis).

## Run locally

Requirements: Node.js 22+, pnpm 10.

1. Install dependencies: `pnpm install`
2. Start the API and UI: `pnpm dev`
3. Open the Vite address shown in terminal (normally http://localhost:5173).
4. API health endpoint: http://localhost:3001/health

The API can also be started independently with `pnpm --filter @relay/api dev`; the UI with `pnpm --filter @relay/web dev`.

## Security and scope

The executor only supports built-in node types and does not execute user-supplied code. Do not expose it publicly or treat it as a production service. Credential storage, authentication, durable execution, sandboxing, integration SDK, and production deployment hardening are not implemented.

## Project direction

See [Architecture](docs/ARCHITECTURE.md) and [Roadmap](docs/ROADMAP.md).

## License

MIT (see LICENSE).
