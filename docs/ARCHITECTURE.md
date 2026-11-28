# Relay architecture (proposed)

Relay is an experimental workflow automation prototype. This document describes the intended direction, not deployed or fully implemented services.

## Intended components

- **Editor:** graph-based workflow authoring.
- **API:** validates requests and coordinates runs.
- **Workflow core:** schema validation, graph ordering and execution rules.
- **Execution workers:** future isolated workers for asynchronous tasks.
- **Connector SDK:** future typed trigger/action interfaces.
- **Persistence:** future workflow definitions and run history.
- **Observability:** future logs, metrics and traces.
- **Security boundaries:** future authentication, authorization, secret handling and sandboxing.

## Current scope

The repository currently describes a small prototype with a graph editor, TypeScript API and limited built-in executor. Capabilities must be verified from the code and tests before being treated as available.

## Security design principles

- Treat workflow inputs and connector output as untrusted.
- Avoid running arbitrary code in the API process.
- Use least-privilege permissions.
- Keep credentials out of workflow payloads, logs and source control.
- Apply resource limits and isolation before introducing user-controlled code execution.
- Require explicit permissions for network access and sensitive operations.

These principles are goals, not a security certification.