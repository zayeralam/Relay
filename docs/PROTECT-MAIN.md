# Protecting `main`

Repository branch protection could not be configured through the available GitHub connection. Configure this manually in GitHub: **Settings → Branches → Add branch protection rule**, branch name `main`.

Suggested settings:

- Require a pull request before merging (at least 1 approval if another reviewer is available).
- Require status checks after CI jobs are configured and verified; do not select checks that have not yet run.
- Require conversation resolution.
- Block force pushes and branch deletion (default protection behavior).
- Consider applying restrictions to administrators where supported.

This is a checklist, not confirmation that the rules are enabled.
