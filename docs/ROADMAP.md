# Relay roadmap

Relay is experimental; this roadmap is directional and may change.

## Foundations
- [ ] Verify a clean install and end-to-end development setup.
- [ ] Add and verify CI checks for build, tests and linting.
- [ ] Improve editor usability and node configuration.
- [x] Define workflow schema version 1, reject unsupported versions, and retain legacy unversioned payload compatibility.

## Workflow lifecycle
- [x] Browser-local workflow autosave, restore, and JSON import/export (size-bounded and validated).
- [ ] Server-side workflow persistence and durable storage.
- [ ] Run history and status.
- [ ] Cancellation, timeouts and retry policy.
- [ ] Durable execution and queueing.

## Security and operations
- [ ] Authentication and authorization.
- [ ] Audit events.
- [ ] Credential storage and rotation.
- [ ] Sandboxed code execution, reviewed independently.
- [ ] Deployment, backup and upgrade documentation.
- [ ] Security review before any production claims.

## Integrations
- [ ] Connector SDK and catalog.
- [ ] Permission-scoped connector actions.
- [ ] Optional AI integrations with explicit tool permissions.

Items above are not implemented unless separately documented and verified.