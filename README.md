# Relay

<p align="center"><img src="assets/relay-execution-tour.svg" width="100%" alt="Animated explanation of Relay workflow execution"/></p>


<p align="center"><strong>Open-source workflow automation, designed for extensibility and self-hosting.</strong></p>

<p align="center">
  <a href="https://github.com/zayeralam/Relay">Repository</a> ·
  <a href="docs/ARCHITECTURE.md">Architecture</a> ·
  <a href="docs/ROADMAP.md">Roadmap</a> ·
  <a href="SECURITY.md">Security</a>
</p>

---

Relay is an early-stage project exploring a developer-friendly way to connect tasks, services and logic into visual workflows. Its long-term direction is a dependable execution core, modular integrations, programmable steps and optional AI capabilities—with deployment and data control.

> **Project status: experimental prototype.** Implementations are limited and distributed across development branches. Relay is not production-ready.

## How Relay works (animated)

<p align="center"><img src="assets/relay-execution-tour.svg" width="100%" alt="Animated Start, Text and Concat graph explaining execution"/></p>

This diagram explains the currently supported Start, Text and Concat flow. It is explanatory artwork, not a screenshot.

## API lifecycle

<p align="center"><img src="assets/relay-api-lifecycle.svg" width="100%" alt="Animated API request lifecycle"/></p>

The API validates the request, orders the graph, runs supported nodes and returns outputs.

## Video

<sub>No verified product demo video has been recorded or published yet. We won't embed unrelated videos or pretend concept art is a working demo. Once a real walkthrough is available, it can be embedded here.</sub>

## Project vision

- **Visual workflow design** — graph-based automation authoring.
- **Extensible connectors** — modular integrations with typed interfaces.
- **Programmable workflows** — code steps, contingent on safe sandboxing.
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

## Quick start

The repository includes a minimal prototype, not a complete automation platform. A development setup is provided below; it has not been independently verified in this session.

```bash
git clone https://github.com/zayeralam/Relay.git
cd Relay
pnpm install
pnpm dev
```

The API listens on `127.0.0.1:3001` and the Vite development server is typically available at `http://localhost:5173`. If startup fails, check that Node.js 22+ and pnpm are installed. Do not expose the API publicly or send sensitive data.

## Architecture direction

Relay is intended to evolve toward a modular platform:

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

Contributions and thoughtful reviews are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT.
