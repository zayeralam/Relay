# Relay

<p align="center"><img src="assets/relay-hero.svg" alt="Handcrafted Relay project banner with a conceptual workflow canvas" width="100%"/></p>

<p align="center">Open-source workflow automation, designed for extensibility and self-hosting.</p>

<p align="center"><a href="https://github.com/zayeralam/Relay">Repository</a> · <a href="docs/ARCHITECTURE.md">Architecture</a> · <a href="docs/ROADMAP.md">Roadmap</a> · <a href="SECURITY.md">Security</a></p>

---

Relay is an early-stage project exploring a developer-friendly way to connect tasks, services and logic into visual workflows. The long-term goal is a dependable execution core, modular integrations, programmable steps and optional AI capabilities—with control over deployment and data.

> **Status:** experimental prototype. The repository's development branches contain a small React Flow editor, a TypeScript API and a limited built-in executor. It is not production-ready.

## Workflow concept

<p align="center"><img src="assets/workflow-concept.svg" alt="Handcrafted vector illustration of a workflow with start, transform, condition and connector stages" width="100%"/></p>

<sub>This hand-authored vector is a concept, not a screenshot of the running product. Planned components are labelled.</sub>

## Project vision

- **Visual workflow design** — build automations on a graph canvas.
- **Extensible connectors** — modular integrations with typed interfaces.
- **Programmable workflows** — code steps, only once safely sandboxed.
- **AI capabilities** — optional AI-powered steps and controlled tool use.
- **Self-hosting** — deployment and data control as design priorities.
- **Reliability and observability** — durable execution, logs, retries and lifecycle controls as roadmap goals.

## Implementation status

| Capability | Status |
|---|---|
| Basic graph canvas | Prototype on development branches |
| TypeScript API | Prototype on development branches |
| Built-in start/text/concat operations | Prototype |
| Graph validation and ordering | Prototype |
| Workflow persistence | Not implemented |
| Authentication / authorization | Not implemented |
| Credential vault | Not implemented |
| Integration catalog | Not implemented |
| Sandboxed code execution | Not implemented |
| AI/agent workflows | Not implemented |
| Production security and reliability | Not implemented |

## Quick start (development prototype)

The app prototype is currently on development branches and is not yet ready for a verified one-command setup.

Prerequisites planned for the prototype: Node.js 22+ and pnpm 10.

```bash
git clone https://github.com/zayeralam/Relay.git
cd Relay
```

This clone currently provides the repository and documentation only; a verified installation and run procedure is not yet published. Check the development branches and pull requests for implementation work, and do not assume the prototype is runnable from this checkout.

## Architecture direction

<p align="center"><img src="assets/architecture-concept.svg" alt="Handcrafted conceptual diagram of proposed editor, core, SDK, workers, storage, observability and security layers" width="100%"/></p>

<sub>Hand-authored concept; not all components shown exist yet.</sub>

Relay is intended to evolve into a modular platform:

1. **Editor** — visual workflow editing and node configuration.
2. **API** — workflow management, permissions and run requests.
3. **Workflow core** — versioned schema, validation and execution semantics.
4. **Workers** — isolated, observable job execution.
5. **Connector SDK** — typed triggers, actions and credential interfaces.
6. **Code sandbox** — separate, constrained execution environments.
7. **AI layer** — optional model providers, structured outputs and controlled tools.
8. **Storage/deployment** — durable storage, backups and self-hosted operations.

This is a proposed direction, not a description of fully implemented services.

## Security

**Do not deploy the current prototype publicly or use it with production credentials or sensitive data.** Authentication, authorization, credential management, durable execution and hardened sandboxing are not yet implemented.

Workflow code and connector actions must be treated as untrusted. Future execution features require isolation, resource limits, restricted network/filesystem access and secret separation.

Read [SECURITY.md](SECURITY.md) and [docs/SECURITY.md](docs/SECURITY.md).

## Roadmap

- [ ] Editor usability and node configuration
- [ ] Workflow save/load and schema versioning
- [ ] Durable runs and execution history
- [ ] Queue, retries, timeout and cancellation
- [ ] Authentication, authorization and audit events
- [ ] Credential vault
- [ ] Connector SDK and integrations
- [ ] Sandboxed code runtime
- [ ] AI nodes and tool permission controls
- [ ] Self-hosted deployment, backups and upgrades
- [ ] Security review and verified CI

See [docs/ROADMAP.md](docs/ROADMAP.md). Roadmap items are planned.

## Contributing

Contributions and thoughtful reviews are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## License

MIT.
