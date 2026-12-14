# Table 2: Development security control matrix

Requirement IDs come from Ready-Pets `docs/security.md`:
**R-CRED** keep secrets out of Git and client code · **R-AUTH** enforce permissions in the backend · **R-LOG** no tokens or sensitive data in logs · **R-CAD** CAD/dispatch uses separate machine credentials · **R-DATA** treat addresses and medical info as sensitive.
Threat categories are STRIDE (S spoofing, T tampering, R repudiation, I info disclosure, D denial of service, E elevation). Swap in our Threat Model report IDs where they differ.

Status key: **Lab ✔** = built and validated in `readypets-devsec-lab` · **RP ✔** = live in Ready-Pets today · **RP pending** = needs SE admin to enable.

| ID | Control | Purpose | Tool | Req / threat | Owner | Config location | Status |
|---|---|---|---|---|---|---|---|
| C-01 | Secret scanning on PRs | Block keys and tokens before merge | gitleaks 8.21.2 + custom ReadyPets rule | R-CRED, R-CAD / I, S | Security team | `.gitleaks.toml`, `security.yml` job `secrets` | Lab ✔ (VR-01) · RP pending |
| C-02 | GitHub secret scanning + push protection | Stop provider tokens at push time | GitHub native | R-CRED / I | SE admin | Repo settings | RP pending (needs admin) |
| C-03 | SAST on PRs | Catch injection, crypto, and logging flaws | Semgrep 1.189.0, 4 ReadyPets rules | R-AUTH, R-LOG, R-DATA, R-CAD / T, I, S | Security team | `semgrep/readypets-rules.yml` | Lab ✔ (VR-02) · RP pending |
| C-04 | SCA on PRs | Block known-vulnerable dependencies | `pnpm audit --prod --audit-level=moderate` | R-DATA / T, I, E | Security team | `security.yml` job `sca` | Lab ✔ (VR-03) · RP pending |
| C-05 | Dependabot alerts + updates | Ongoing dependency alerts after merge | GitHub Dependabot | R-DATA / T, E | SE admin | `.github/dependabot.yml` + settings | RP pending (Dependabot is **Disabled**) |
| C-06 | Lint on PRs | Enforce coding rules that are cheap to check | ESLint 9 + typescript-eslint | R-LOG / I | SE team | `eslint.config.mjs` | Lab ✔ (VR-04) · RP ✔ (`pnpm lint` in CI) |
| C-07 | Typecheck, tests, build on PRs | Correctness gate | `pnpm typecheck/test/build` | R-AUTH / T | SE team | Ready-Pets `ci.yml` | RP ✔ |
| C-08 | Protected `main` (ruleset) | No direct push; PR + checks required | GitHub ruleset | R-AUTH / T, R | SE admin | Repo rulesets | Lab: VR-05 · RP pending (no rulesets today) |
| C-09 | Two non-author reviews | One correctness, one security reviewer | Ruleset: 2 approvals, code owners, stale dismissal | All / T | SE + security teams | Ruleset, `CODEOWNERS`, PR template | Lab ✔ config · RP pending |
| C-10 | Least-privilege CI tokens | PR jobs cannot write or read secrets | `permissions: contents: read` | R-CRED / E | SE team | All workflows | Lab ✔ · RP ✔ |
| C-11 | OIDC for cloud deploys | No long-lived AWS keys in GitHub | `aws-actions/configure-aws-credentials` + IAM roles | R-CRED / I, E | SE AWS admin | `ci.yml`, `preview.yml` | RP ✔ |
| C-12 | Environment-gated secret delivery | Only the DB-prep job gets the preview DB URL | GitHub environments + Secrets Manager | R-CRED / I | SE AWS admin | Ready-Pets preview workflow | RP ✔ by config · live negative test pending (VR-06) |
| C-13 | Frozen lockfile + pinned toolchain | Reproducible builds, no surprise deps | `--frozen-lockfile`, `.nvmrc`, `packageManager` | R-DATA / T | SE team | `package.json`, workflows | RP ✔ · Lab ✔ (VR-07) |
| C-14 | No `.env` in deploy bundles | Secrets never ship in artifacts | `find . -name '.env*'` check | R-CRED / I | SE team | `ci.yml` package step | RP ✔ |
| C-15 | 2FA for all members | Stop account takeover | GitHub org setting | R-AUTH / S | Org owner | Org settings | RP pending (confirm with org owner) |
