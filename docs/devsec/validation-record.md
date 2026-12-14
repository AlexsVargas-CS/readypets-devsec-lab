# Table 3: Validation record

Run on **Dec 14, 2026** in `AlexsVargas-CS/readypets-devsec-lab` (public, fixtures only) on GitHub-hosted runners (`ubuntu-latest`).
Each prediction was written **before** the run, in the PR description.
Config version for every case: workflow `.github/workflows/security.yml` at baseline commit `e934522`. Tools: gitleaks 8.21.2, Semgrep 1.189.0, pnpm 10.28.0 audit, ESLint 9 + typescript-eslint 8.

| Case | Control | Setup | Steps | Expected | Actual | Evidence | Result | Commits |
|---|---|---|---|---|---|---|---|---|
| VR-00 | C-04 SCA | Baseline pinned lodash 4.17.21 (the commonly cited "safe" version) | `pnpm audit --prod` locally | Pass | **Fail:** 2 advisories (GHSA-r5fr-rjxr-66jc high, GHSA-xxjr-mmjv-4gpg moderate). Fixed by upgrading to 4.18.1 | Local audit output | **Unplanned real finding.** Baseline changed before first commit | `e934522` |
| VR-01a | C-01 Secret scan | Hardcode fake `rpdk_live_…` dispatch key in `src/dispatch/config.ts` | Open PR #1 | Secret scan fails, other 3 checks pass | Secret scan **failed**: 2 findings (`readypets-dispatch-hmac-key`, `generic-api-key`) at `config.ts:2`. SAST, SCA, Lint passed | Actions run #2 (public log) | Pass (control worked) | `0de92ec` |
| VR-01b | C-01 | Load key from env; fail closed if unset | Push fix to PR #1 | Secret scan passes | All 4 checks **passed** | Actions run #6 | Pass | `4db8af8`, `ec27ffd` |
| VR-01c | C-01 log hygiene | Same run as VR-01a | Read CI log | `--redact` hides the whole key | **Not fully.** Custom rule had a capture group `(live|test)`, so gitleaks redacted only "live" and printed the rest of the fake key | Run #2 log line 11 | **Fail → fixed:** regex changed to `(?:live|test)` | `ec27ffd` |
| VR-02a | C-03 SAST | Plant 4 weaknesses in `intake.ts`: SQL from template string, `===` on HMAC, `Math.random` invite code, auth header in log | Open PR #2 | 4 findings, SAST fails, others pass | SAST **failed** with exactly 4 blocking findings: `rp-hmac-timing-unsafe-compare` (l.21), `rp-sql-built-from-input` (l.26), `rp-insecure-random` (l.31), `rp-log-auth-header` (l.36). Secret scan and SCA passed | Actions run #3 (public log) | Pass | `8d020b7` |
| VR-02b | C-03 | Restore parameterized query, `timingSafeEqual`, `crypto.randomInt`, safe log | Push fix to PR #2 | SAST passes | All 4 checks **passed** | Actions run #9 | Pass | `da24e92` |
| VR-03a | C-04 SCA | Pin lodash 4.17.20 and jsonwebtoken 8.5.1 | Open PR #3 | ≥3 advisories, SCA fails | SCA **failed**: 7 advisories (3 high, 4 moderate): jsonwebtoken GHSA-8cf7-32gw-wr33, GHSA-hjrf-2m68-5959, GHSA-qwph-4952-7xr6; lodash GHSA-35jh-r3h4-6jhm, GHSA-r5fr-rjxr-66jc, GHSA-29mw-wpgm-hmr9, GHSA-xxjr-mmjv-4gpg. Other checks passed | Actions run #4 (public log) | Pass | `9fc1ee1` |
| VR-03b | C-04 | Upgrade to lodash 4.18.1, jsonwebtoken 9.0.3 | Push fix to PR #3 | SCA passes | All 4 checks **passed** | Actions run #7 | Pass | `3cc8890` |
| VR-04a | C-06 Lint | Add `==` and `console.log` in `isOpen()` | Open PR #4 | 2 lint errors, Lint fails | Lint **failed**: `no-console` (43:3), `eqeqeq` (44:17). Other checks passed | Actions run #5 (public log) | Pass | `8fb553d` |
| VR-04b | C-06 | Restore `===`, remove console | Push fix to PR #4 | Lint passes | All 4 checks **passed** | Actions run #8 | Pass | `607ceea` |
| VR-05a | C-08 Protected main | Ruleset `main protection` on default branch: PR required, 2 approvals, code owners, stale dismissal, 4 required checks, empty bypass list | Direct `git push origin main` with a docs commit | Push rejected | **Rejected:** `GH013: Repository rule violations` — "Changes must be made through a pull request" and "4 of 4 required status checks are expected" | git push output, 11:34 Dec 14 | Pass | `09c0c32` (rejected) |
| VR-05b | C-08/C-09 | PR #2 with SAST failing | Open merge panel on PR #2 | Merge blocked | **Blocked:** "Review required: at least 2 approving reviews", SAST marked Required and failing, "Merging is blocked", merge button disabled | PR #2 merge panel | Pass | `8d020b7` |
| VR-05c | C-09 Two reviewers | Author tries to merge own PRs after all checks pass | Check merge panel on PR #1 | Still blocked until 2 non-author approvals | Blocked: "New changes require approval from someone other than the last pusher" | PR merge panel | Pass | `ec27ffd` |
| VR-06 | C-12 Secret delivery | Ready-Pets preview workflow: preview DB URL in AWS Secrets Manager, read only by the DB-prep job in a protected environment through its own OIDC role | Config review | Only that job can assume the role; the build/test job has no `id-token` permission | **Verified by config review.** Live negative test (unauthorized job tries to read) needs AWS/repo admin | Ready-Pets preview workflow (private repo) | Partial | Ready-Pets `main` |
| VR-07 | C-13 Reproducible build | Fresh clone, empty pnpm store | `git clone` → `pnpm install --frozen-lockfile` → lint, audit, Semgrep, gitleaks | All pass | All pass on `e934522`. Note: local Node 22.23.5 vs CI Node 24; lockfile still installed cleanly | Terminal log, Dec 14 | Pass | `e934522` |

## Notes
- Every broken case failed **only** the intended check. That shows the checks are independent and a pass on one does not hide a failure on another.
- VR-00 and VR-01c were not planned. Both are real findings, and both were fixed.
