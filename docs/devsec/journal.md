# DevSec process journal

## Nov 2, 2026: audit and plan
- Audited Ready-Pets. Strong base: pinned toolchain, frozen lockfile, read-only CI tokens, OIDC for AWS, no `.env` in bundles.
- Gaps: no secret scanning, SAST, or SCA; no rulesets on `main`; one reviewer; Dependabot off. Found a PR that merged with a failing check.
- Sent the SE team a request for admin access and a sync before changing any repo policy.

## Nov 6 to Dec 13: blocked
- Admin access was not granted, so policy work on Ready-Pets stalled, and the submission missed the Nov 6 deadline. Lesson: when blocked on access, prove controls in a repo we own instead of waiting.

## Dec 14, 2026: lab repo and validation
- Created `readypets-devsec-lab` (public, fixtures only) where we are admin.
- Wrote 4 Semgrep rules mapped to our secure coding guide, a gitleaks rule for the dispatch key format, and ESLint rules.
- Ran 4 broken/fixed PR pairs. Every prediction held, and each broken PR failed only its own check.
- **Surprise 1:** lodash 4.17.21, which we assumed was safe, now has 2 advisories. The scanner caught what we assumed.
- **Surprise 2:** our own gitleaks rule used a capture group, so `--redact` hid only part of the fake key in the CI log. Fixed with a non-capturing group. Lesson: test the scanner's output, not just its exit code.

## AI use
- Allowed: DeBruhl confirmed on Sept 29 that the team may use AI, and the sponsors consented.
- Used Claude (Anthropic) to draft the workflow, Semgrep rules, docs, and slides, and to drive the GitHub UI for the ruleset and PRs.
- Every scanner result in Table 3 comes from a real run, not from the AI. We checked each one against the Actions logs.
