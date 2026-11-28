# Relay Architecture (proposed)

Relay is being designed as a modular TypeScript/Node.js application. This document describes a proposal, not implemented architecture.

## Major components

- **Editor:** React-based visual graph editor; edits a versioned workflow definition.
- **API:** Authentication, workflow CRUD, credentials, run requests and run inspection.
- **Workflow core:** Validates graph structure, resolves dependencies, defines execution semantics.
- **Execution service:** Runs workflow steps, tracks state, handles retries/timeouts and cancellation.
- **Worker system:** Executes queued jobs; workers should be isolated from API processes.
- **Integration packages:** Typed connectors with schemas, auth requirements, trigger/action definitions and tests.
- **Code steps:** JavaScript/TypeScript and Python support is planned. Execute code in isolated environments with resource limits, no ambient secrets, and restricted network access; never use eval or unrestricted child processes in the API.
- **AI nodes:** Provider-neutral model configuration, prompts, tool calling, structured outputs, guardrails and observability.
- **Persistence:** PostgreSQL for durable data; optional queue/cache infrastructure.
- **Deployment:** Docker Compose for a single-host deployment initially; production scaling guidance later.

## Workflow model

A workflow is a directed graph with nodes, edges, typed input/output schemas, configuration, and explicit versioning. Validation should reject invalid references, unsupported node types, cycles where unsupported, and unsafe configurations before execution.

## Execution reliability requirements

- Durable run and step state.
- Explicit statuses, timestamps and structured logs.
- Retry policy with backoff and limits.
- Timeouts and cancellation.
- Idempotency strategy for retried actions.
- Concurrency limits and queue back-pressure.
- Secrets are encrypted at rest and never printed in logs.
- Run history and audit events.

## Security principles

Workflow code is untrusted. Isolation must be a hard boundary, not a prompt or a UI feature. Prefer disposable sandbox/container execution with quotas, minimal filesystem access, explicit network policy and no access to host credentials. Treat integration credentials and AI tool permissions as least-privilege. Document the threat model before offering code execution publicly.
