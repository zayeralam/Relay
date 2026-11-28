# Security scope

Relay is an experimental prototype and is not suitable for public production deployment.

## Risks and prerequisites

- No production authentication or authorization is currently established.
- Do not supply real credentials, private data or secrets.
- Do not expose the prototype API to untrusted networks.
- Do not run untrusted code on a host with secrets or privileged access.
- Future code execution must be isolated from the API and host, with strict resource and network controls.
- Planned protections are not implemented until code and tests verify them.

## Reporting

Use GitHub's private vulnerability reporting feature if it is enabled for this repository. Otherwise, contact the maintainer privately rather than posting sensitive exploit details in public issues.

## Production readiness

No production-supported version is currently declared.