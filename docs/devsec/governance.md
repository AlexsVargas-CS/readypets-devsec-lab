# Repository access and review

## Visibility
- **Ready-Pets stays private.** It holds the design for a system that handles household addresses and pet medical data, and the sponsor has not approved open source.
- **This lab is public on purpose.** It holds only fixtures and fake secrets. GitHub enforces rulesets on public repos for free accounts, so we can prove the controls here.

## Roles (least privilege)
| Role | Who | Access |
|---|---|---|
| Admin | SE team lead + course professor | Settings, rulesets, secrets |
| Maintain | Security team lead | Manage PRs, no settings |
| Write | SE and security team members | Branches and PRs only |
| Read | Sponsor, if requested | View only |

2FA is required for every member (org setting).

## Protected `main`
Ruleset `main protection` on the default branch:
- Pull request required. No direct pushes, no force pushes, no deletion.
- **2 approvals** required. Stale approvals are dismissed when new commits are pushed. The latest push must be approved by someone other than the pusher.
- **Code owner review** required for `.github/`, scanner configs, and `src/dispatch/` (see `CODEOWNERS`).
- **Required checks:** Secret scan (gitleaks), SAST (Semgrep), SCA (pnpm audit), Lint (ESLint). A failed **or missing** check blocks merge.
- **Bypass list: empty.** Admin bypass is allowed only for a production outage. The admin must open a follow-up PR within 24 hours and log it in the journal.

## Two reviewer roles
| | Reviewer 1: correctness | Reviewer 2: security |
|---|---|---|
| Who | SE team member (not the author) | Security team member (code owner) |
| Looks at | Behavior, tests, migrations | PR template security checklist, scanner output |
| How assigned | Author requests from SE team | **Automatic** through `CODEOWNERS` on sensitive paths; otherwise author requests a security reviewer |

**Re-review:** any new commit dismisses earlier approvals, so changed code is always re-reviewed.

## Platform-enforced vs team procedure
| Enforced by GitHub | Team procedure |
|---|---|
| PR required, 2 approvals, code-owner review, stale dismissal | Reviewer 1 checks correctness, Reviewer 2 checks security |
| Required status checks block merge | Triage of findings within 2 working days |
| No force push / deletion on `main` | Admin bypass only for outages, with follow-up |
| CI token is read-only | Secret sharing through a private channel (until a vault exists) |
