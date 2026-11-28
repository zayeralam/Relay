# Security scope

Relay is an experimental prototype and is not suitable for public production deployment.

## Prototype API protections

- Binds to loopback by default.
- Accepts only JSON on the execution route.
- Enforces a request-size ceiling and request timeout.
- Validates graph shape, identifiers, duplicate edges, supported node types and graph limits.
- Uses only built-in operations; no arbitrary code or external integrations are executed.

These safeguards reduce some risks but do not constitute a security audit. The API has no production authentication, authorization, credential storage, durable execution or sandbox. Keep it on localhost; do not use real secrets or sensitive data.

## Future requirements

Before public deployment, implement authentication/authorization, secure credential handling, isolated execution, resource/network restrictions, logging/auditing, dependency review, security testing and documented operational controls.

## Reporting

Use GitHub's private vulnerability reporting feature if enabled; otherwise contact the maintainer privately rather than posting sensitive details publicly.
