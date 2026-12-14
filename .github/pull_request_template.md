## What changed and why

## Correctness review (reviewer 1)
- [ ] Builds and tests pass locally and in CI
- [ ] Behavior matches the ticket; edge cases handled
- [ ] Migrations reviewed, no schema sync

## Security review (reviewer 2)
- [ ] No secrets, tokens, or populated `.env` files added (SC-6)
- [ ] Queries use parameters, never string building (SC-1)
- [ ] Signatures and tokens compared in constant time (SC-2)
- [ ] Codes and tokens come from `crypto`, not `Math.random` (SC-3)
- [ ] No tokens, credentials, addresses, or medical details in logs (SC-4)
- [ ] Permissions checked in the backend from ReadyPets data, not client claims (SC-7)
- [ ] All four security checks green. A skipped or missing check is not a pass.

## Exceptions
If a finding is accepted rather than fixed, link the exception entry in `docs/devsec/findings-policy.md`.
