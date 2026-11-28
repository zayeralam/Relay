# Relay Roadmap

The milestones below are goals, not claims of existing functionality.

## Phase 0 — Foundation
- Repository structure, TypeScript tooling, formatting and linting.
- Architecture and threat-model notes.
- CI checks and contribution guidance.

## Phase 1 — Workflow MVP
- Editor canvas with nodes, edges, selection and save/load.
- Workflow schema and validation.
- Manual trigger and a small set of built-in nodes.
- Execution API, worker, run history and step logs.
- Local Docker Compose environment.

## Phase 2 — Reliability
- Durable queue and retries.
- Timeouts, cancellation, idempotency and concurrency controls.
- Workflow versioning and migration strategy.
- Credential management and audit logs.

## Phase 3 — Integration SDK
- Connector manifest, typed schemas and auth interface.
- Testing harness and examples.
- Expand integration catalog incrementally; avoid promising hundreds until quality and maintenance are proven.

## Phase 4 — Code nodes
- JavaScript/TypeScript sandbox.
- Python sandbox as a separate runtime.
- Resource limits, policy controls, isolated secrets and controlled networking.

## Phase 5 — AI workflows
- Provider abstraction and model configuration.
- AI node, structured output, tool calling and agent loop.
- Human approval and observability for agent actions.

## Phase 6 — Self-hosting and hardening
- Docker Compose, configuration validation and health checks.
- Backup/restore and upgrade documentation.
- Security review, test coverage and release process.

## Quality gates

Each phase should include tests, documentation, and a verified demo. Do not mark planned features complete without implementation and tests.
