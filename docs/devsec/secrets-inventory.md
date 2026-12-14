# Table 1: Secrets inventory (Ready-Pets)

Descriptions only. No secret values appear in this repo or in any team document.
Source: Ready-Pets README, security doc, and CI workflows (read Dec 14, 2026). Internal resource names are left out of this public copy.

| ID | Secret | Purpose | Env | Owner | Authorized users / services | Storage and delivery | Rotation / revocation |
|---|---|---|---|---|---|---|---|
| S-01 | `DATABASE_URL` (dev) | API connection to the shared dev Supabase Postgres | dev | SE team (repo admin) | SE devs, security team; `apps/api` only | `apps/api/.env` on each laptop (gitignored). Shared through a private channel today | Rotate the DB password in Supabase on offboarding or exposure; update each `.env` |
| S-02 | `DATABASE_URL` (preview) | Preview DB for PR previews | preview | SE team (repo admin) | Only the preview DB-prep job, inside a protected GitHub environment | AWS Secrets Manager, fetched through a dedicated GitHub OIDC role that only the DB-prep job can assume. No GitHub secret stored | Rotate in Secrets Manager; jobs pick up the new value on the next run |
| S-03 | `GOOGLE_PLACES_API_KEY` | Address search and selection in the API | dev | SE team | `apps/api` only | `apps/api/.env` (gitignored) | Rotate in Google Cloud console; restrict key by API |
| S-04 | Dispatch HMAC signing key (planned) | Signs simulated 911/CAD dispatch events (blue feature) | dev, staging | Security team (Alex) | Dispatch simulator and `POST /dispatch/events` only | Env var `READYPETS_DISPATCH_HMAC_KEY`, never in source (see VR-01) | Rotate on exposure; support two keys during rollover |
| S-05 | Supabase service-role key | Backend admin access to Supabase | dev, staging | SE team | `apps/api` only, never mobile or web | Backend-only env (per `docs/security.md`) | Rotate in Supabase dashboard |
| S-06 | Session encryption key | Encrypts stored Supabase tokens in server sessions | dev, staging | SE team | API instances | Dev: generated under `~/.readypets-dev/`. Staging: backend env config | Replacing it requires revoking sessions (documented); no auto-rotation yet |
| S-07 | AWS deploy credentials | Deploy API to Elastic Beanstalk; publish previews | staging, preview | SE team (AWS admin) | `deploy-api` and `deploy` jobs on `main` only | **No stored secret.** GitHub OIDC (`id-token: write`) assumes short-lived AWS deploy roles | Short-lived tokens; revoke by editing the IAM role trust policy |
| S-08 | AWS SES developer access | Sends real caregiver invite email locally | dev | ReadyPets team admin | Individual AWS logins in the ReadyPets Developers group | AWS CLI v2 browser sign-in, per person | Remove the user from the group on offboarding |
| S-09 | Supabase publishable key + URL | Client sign-in | all | SE team | Public by design | `EXPO_PUBLIC_*` / `PUBLIC_CONSOLE_*` vars | Not a secret. Rule: never put a secret in a public-prefixed var |

## Secret management scheme
- **Dev:** `.env` files from `.env.example`, never committed. Values come from a teammate through a private channel. **Gap:** move to a shared vault (1Password or AWS Secrets Manager) so access is logged and revocable per person.
- **CI and cloud:** no long-lived cloud keys in GitHub. Jobs that need AWS use OIDC roles. Jobs that need the preview DB read it from Secrets Manager through an environment-gated role.
- **Separation:** dev, preview, and staging use different databases and roles.
- **Onboarding:** admin adds GitHub access (2FA required) and the AWS group; a teammate shares the dev `.env` values privately.
- **Offboarding:** remove from GitHub org and AWS group; rotate S-01 and S-03 if the person had them.
- **Accidental exposure:** treat it as compromised. Rotate first, then remove it from the code, then check logs for use. Deleting the commit is not enough; history and forks keep it.

## Development infrastructure
| Asset | Owner | Access | Updates | Config | Backup |
|---|---|---|---|---|---|
| Dev laptops | Each developer | Personal | OS and Node 24 / pnpm 11 kept current | `.nvmrc`, `packageManager` | n/a (code in GitHub) |
| GitHub repo + Actions runners | SE team admin | Org members, 2FA | GitHub-hosted runners | `.github/workflows/` | GitHub |
| Supabase (dev DB, auth) | SE team | Team admins | Supabase managed | Migrations in repo | Supabase backups |
| AWS (Beanstalk, S3, SES, Secrets Manager) | SE team AWS admin | IAM roles, OIDC | AWS managed | IAM roles, environments | S3 versioning (to confirm) |

CI jobs that can reach secrets: the staging deploy job (main only) and the two preview jobs that run in protected environments. `validate`, `database`, and all PR checks run with `contents: read` and no secrets.
