# Security Policy

Relay is an experimental project and is **not suitable for production deployment**. There are no supported production releases.

## Safe use
- Do not deploy this prototype publicly or use it with production credentials or sensitive data.
- Do not run untrusted workflow code on a host that contains secrets.
- Do not assume planned security controls are implemented.
- Review changes, dependencies and CI workflows before running them.

## Reporting a vulnerability
If private vulnerability reporting is enabled, use the repository's **Security** tab to report suspected vulnerabilities privately. Otherwise, contact the maintainer privately through an available GitHub channel. Do not publish exploit details in public issues.

## Security automation
The repository aims to run CodeQL static analysis, dependency review on pull requests, automated secret scanning and Dependabot updates. Scan results depend on GitHub Actions being enabled and successfully completing. These automated checks do not replace a manual review or establish that the code is safe.

## Support
No production releases or supported production versions exist yet.
