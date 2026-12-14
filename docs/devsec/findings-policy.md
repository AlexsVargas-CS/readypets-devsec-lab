# Findings policy

## What blocks merge
| Check | Blocks when |
|---|---|
| Secret scan | Any finding |
| SAST | Any ReadyPets rule finding (all are severity ERROR) |
| SCA | Any **moderate or higher** advisory in production dependencies |
| Lint | Any error |
| Any check | Failed, cancelled, **or missing**. A check that did not run is not a pass. |

## Who triages
- Secret scan and SAST findings: security team, within 2 working days.
- SCA and lint findings: the PR author first, security team confirms.

## False positives and exceptions
1. Open an exception entry below with: finding ID, why it is safe, who approved, expiry date.
2. A security team member and an SE team member must both approve it.
3. Suppress narrowly: a `nosemgrep: <rule-id>` comment on one line, or a gitleaks fingerprint in `.gitleaksignore`. Never disable a whole rule.
4. Every exception expires in 30 days or at the next sprint review, whichever comes first.

## Exception log
| ID | Finding | Reason | Approved by | Expires |
|---|---|---|---|---|
| (none yet) | | | | |
