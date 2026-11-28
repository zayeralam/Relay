# Relay security scope

Relay is an experimental prototype and is **not suitable for production deployment**.

## Safe use

- Do not expose the prototype to the public internet.
- Do not use production credentials, secrets or sensitive personal data.
- Do not run untrusted workflow code on a host that has access to secrets.
- Review dependencies, workflow inputs and external integrations.
- Planned security controls must not be assumed to exist.

## Design requirements for future work

- Authentication and authorization with least privilege.
- Secret isolation, storage and rotation.
- Input validation and resource limits.
- Isolation for code execution and connector operations.
- Restricted network and filesystem access.
- Audit logging without secret leakage.
- Security tests and independent review.

## Reporting

Use GitHub's private vulnerability reporting feature if enabled for this repository. Otherwise contact the maintainer privately through an available GitHub channel. Do not publish exploit details in public issues.

There are no production releases or supported production versions at this time.