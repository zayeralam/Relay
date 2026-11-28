# Security notes

Relay is experimental and must not be deployed as a public service in its current state.

- No authentication or authorization is implemented.
- No credential vault or secrets management exists.
- The MVP only executes a small allowlist of built-in operations; arbitrary user code is not supported.
- The API is not hardened against abuse, resource exhaustion, or hostile network exposure.
- Future code execution must use a separate sandbox boundary, resource quotas, restrictive network/filesystem policies, and explicit secret isolation. In-process execution and unrestricted shell access are not acceptable.
- Review the threat model and tests before adding execution, integrations, or AI tool access.

Report security issues privately to the repository owner rather than publishing exploit details.
