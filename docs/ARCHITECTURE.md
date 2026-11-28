# Relay architecture (proposed)

Relay is an experimental prototype. This document describes a proposed direction, not a fully implemented system.

## Intended components

- **Web editor:** visual graph editing and node configuration.
- **API:** workflow definitions, validation and execution requests.
- **Workflow core:** versioned graph model and deterministic built-in execution.
- **Workers:** isolated execution, with resource and network limits.
- **Connector SDK:** typed trigger/action contracts and credential boundaries.
- **Storage:** durable workflow definitions, run state and logs.
- **AI layer:** optional model-provider adapters and narrowly scoped tool permissions.

## Security boundaries

The API must not execute arbitrary user code in its own process. Untrusted code and connector actions require isolated execution, bounded resources, controlled networking, secret isolation and auditability. Authentication, authorization and credential storage are prerequisites for production deployment.

## Current status

The repository's main branch contains project documentation and illustrations. The prototype implementation and related configuration are being reviewed in development branches; build and test results have not been independently verified here.