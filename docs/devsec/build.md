# Standardized build

## Ready-Pets (already in place)
| Item | Standard | Where it's set |
|---|---|---|
| Runtime | Node.js 24 LTS | `.nvmrc`, `setup-node` in CI |
| Package manager | pnpm 11.19.0 | root `packageManager`, `pnpm/action-setup` |
| Dependencies | Lockfile committed, `pnpm install --frozen-lockfile` | `pnpm-lock.yaml`, CI |
| Forbidden | `npm install`, `package-lock.json` | README |
| Build commands | `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` | README, `ci.yml` |
| Env setup | Copy `.env.example` to `.env` / `.env.local`; get values privately | README |
| Mobile tooling (optional) | iOS Simulator, Android Studio, or Expo Go | README |
| Editor extensions | Required: ESLint. Optional: Prettier, GitLens | This doc |

## This lab
- Node 24 in CI, pnpm 10.28.0 (pinned in `packageManager`), lockfile committed.
- `pnpm install --frozen-lockfile && pnpm lint`. Scanners: see `security.yml`.

## Clean-environment reproduction (VR-07)
Dec 14, 2026: fresh clone of commit `e934522` into an empty folder with an empty pnpm store. `pnpm install --frozen-lockfile`, lint, `pnpm audit`, Semgrep, and gitleaks all passed. The only difference was local Node 22 vs CI Node 24. That still worked, but it is why we pin Node with `.nvmrc`.

**Still to do:** a teammate (Joel or Eman) repeats this on their own machine for Ready-Pets itself and records the outcome here.
