# Secure coding guide

**Source:** OWASP Secure Coding Practices Quick Reference Guide (v2.1), with the OWASP Node.js Security Cheat Sheet for stack-specific detail. Rule numbers below are ours.

| ID | Rule | Why it matters for ReadyPets | How it is checked |
|---|---|---|---|
| SC-1 | Database queries use constant text with `$1` parameters. Never build SQL from input. | Addresses from dispatch events reach the DB. | **SAST** `rp-sql-built-from-input` |
| SC-2 | Compare signatures, tokens, and codes with `crypto.timingSafeEqual`. | Dispatch events are HMAC-signed; `===` leaks timing. | **SAST** `rp-hmac-timing-unsafe-compare` |
| SC-3 | Codes and tokens come from `crypto` (`randomInt`, `randomBytes`), never `Math.random`. | Caregiver invite codes grant pet access. | **SAST** `rp-insecure-random` |
| SC-4 | Never log tokens, auth headers, invite codes, addresses, or medical details. Use the app logger, not `console`. | Matches the logging rule in `docs/security.md`. | **SAST** `rp-log-auth-header` + **lint** `no-console` |
| SC-5 | Use strict equality (`===`) everywhere. | Loose equality causes type-coercion bugs in status and role checks. | **Lint** `eqeqeq` |
| SC-6 | No secrets in source or in `EXPO_PUBLIC_` / `PUBLIC_CONSOLE_` variables. | Mobile and web bundles are public. | **Secret scan** (gitleaks) + **manual review** |
| SC-7 | Permissions are decided in the backend from ReadyPets data, never from client claims. | Caregivers must only see what owners grant. | **Test** (API authorization tests) + **manual review** |

## How lint and SAST complement each other
Lint checks **how code is written**: one file at a time, fast, style and simple bug patterns (`==`, `console`). SAST checks **what the code does with data**: whether a value built from input reaches a query, or whether an HMAC result is compared unsafely. In our tests (VR-02 and VR-04) each tool caught problems the other one did not.

## What SAST cannot catch
- Broken business logic, like a caregiver seeing a pet they were never invited to (SC-7). That needs tests and review.
- Data that flows across files or services our simple rules don't follow.
- Secrets in config, or vulnerable dependencies (that's the job of secret scanning and SCA).
- Anything in a rule we didn't write. Our 4 rules are narrow on purpose, so they produce few false positives.
