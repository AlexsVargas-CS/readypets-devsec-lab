# DevSec: Securing the Development Environment (Ready-Pets)

CSC 4260 security team: Alex Vargas (lead), Joel, Eman. Product repo: `CPSECapstone/Ready-Pets` (private, SE team admin).

## Start here
| Topic | Document |
|---|---|
| Environment setup and build | [build.md](build.md) |
| Secrets inventory (Table 1), secret handling, infrastructure owners | [secrets-inventory.md](secrets-inventory.md) |
| Control matrix (Table 2) | [control-matrix.md](control-matrix.md) |
| Validation record (Table 3) | [validation-record.md](validation-record.md) |
| Secure coding guide (OWASP, 7 rules) | [secure-coding.md](secure-coding.md) |
| Repo access, branch protection, review roles | [governance.md](governance.md) |
| Which findings block merge, triage, exceptions | [findings-policy.md](findings-policy.md) |
| Process journal and AI use | [journal.md](journal.md) |
| CI and scanner config | [`.github/workflows/security.yml`](../../.github/workflows/security.yml), [`semgrep/`](../../semgrep/), [`.gitleaks.toml`](../../.gitleaks.toml), [`eslint.config.mjs`](../../eslint.config.mjs) |
| Review checklist | [`.github/pull_request_template.md`](../../.github/pull_request_template.md), [`CODEOWNERS`](../../.github/CODEOWNERS) |

## Why a lab repo
We have write but not admin on Ready-Pets, and Dependabot and rulesets can only be turned on by an admin there. So we built and proved every control here first, on fixtures that copy Ready-Pets' stack (TypeScript, Node 24, pnpm, NestJS-style dispatch code). The rollout to Ready-Pets is a single PR with these files plus four admin settings.

## Rollout to Ready-Pets (next)
1. PR: add `security.yml`, `semgrep/`, `.gitleaks.toml`, PR template, `CODEOWNERS`, `docs/devsec/`.
2. Admin: enable Dependabot alerts, secret scanning, and push protection.
3. Admin: create the `main protection` ruleset (see governance.md) with the 4 security checks plus `Build and test`.
4. Org owner: confirm 2FA is required.
5. Rerun VR-01 to VR-05 against Ready-Pets and add the results to Table 3.
