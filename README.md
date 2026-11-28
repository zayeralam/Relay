# Relay

<p align="center"><strong>A small workflow-automation prototype with a visual graph and TypeScript execution core.</strong></p>

> **Status: experimental prototype.** Relay is not production-ready. Concept artwork and planned capabilities are not implemented features.

## Current scope

The repository's prototype supports a limited set of built-in workflow operations (Start, Text and Concat/Join), basic graph validation/order, and a development API. The editor and implementation are evolving; verify the current branch and CI before relying on specific behavior.

| Capability | Status |
|---|---|
| Visual workflow editor | Prototype |
| Built-in Start/Text/Concat nodes | Prototype |
| Graph validation and execution | Prototype |
| Accounts, authentication and authorization | Not implemented |
| Credential vault | Not implemented |
| Integration catalog | Not implemented |
| Durable workflow storage | Not implemented |
| Sandboxed arbitrary code | Not implemented |
| AI/agent execution | Not implemented |
| Production deployment/security | Not implemented |

## Development

```bash
git clone https://github.com/zayeralam/Relay.git
cd Relay
pnpm install
pnpm dev
```

Development requirements: Node.js 22+ and pnpm. This setup is not a production deployment guide.

## Security warning

**Do not expose this prototype to the public internet or use production credentials, secrets, or sensitive data.** The API currently lacks authentication, authorization and production-grade isolation/rate limiting. Treat workflow inputs as untrusted.

Read [SECURITY.md](SECURITY.md) and [docs/SECURITY.md](docs/SECURITY.md).

## Roadmap

Persistence, reliable execution, authentication/authorization, credential management, connector support, isolated execution, AI features and production deployment are planned—not currently promised capabilities.

See [docs/ROADMAP.md](docs/ROADMAP.md).

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT.
