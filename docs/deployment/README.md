# Bonde deployment setup — 28 December 2026

This checklist supersedes the older manual-only deployment instructions while this rollout is in progress. It does not claim a live-production launch.

## Approved configuration

- Preserve the `pappycoder` repositories; publish `main` and `staging` copies under `Bonde-Technologies` as public repositories.
- Use the existing Bonde Vercel projects. `main` is Production and `staging` is Preview; other branches do not deploy automatically.
- Main remains a pre-release sandbox. Its explicit sandbox exception and shared Supabase with staging are approved. Signing and mobile distribution remain deferred.
- Web retains its build-time `NEXT_PUBLIC_SITE_MODE` switch, set to `waitlist`, and the approved form remains unchanged. Preview canonical URLs use the staging domain.
- GitHub Actions in the original account was suspended. Public Bonde Web/Admin checks have now executed successfully. Their legacy Actions deployment jobs remain disabled, avoiding duplicate native Git releases.
- Backend builds validate project, repository, branch and settings before compiling; only successful compilation can apply committed migrations. Migrations are not automatically rolled back after a later packaging or health failure.
- Backend queue activation uses the trusted Vercel GitHub deployment-success event, current branch SHA, healthy fixed public API host, authenticated release identity, and a deployment-bound seed. Event URLs never receive job credentials. Two existing job tokens are stored only as encrypted GitHub secrets with the user's explicit approval.

## Release checklist

- [x] Create public organization copies and review main/staging history scan findings.
- [x] Connect Backend, Admin and Web Vercel projects to their Bonde repositories; Production branch is `main`.
- [x] Correct stale local project/team references and validate all four manifests.
- [x] Retain mobile public staging/main API configuration and defer signing/distribution.
- [x] Sync all remote application environments (Backend: 85; Admin: 4; Web: 16 scoped records).
- [x] Remove the approved 50 retired backend records after replacement values are synced.
- [x] Configure both encrypted release-activation tokens and Mobile staging/main build environments.
- [x] Complete local backend check (1,045 unit + 362 e2e), 54 backend tooling tests, two release-controller tests, Web builds in both modes, and 34 Web HTTP routing tests. Admin lint/type/environment checks pass; its local build hit Google Fonts connectivity, while its public CI build passes.
- [x] Scan new deployment commits and open staging PRs in all four public repositories.
- [ ] Merge reviewed configuration to staging/main and synchronize both remotes.
- [x] Remove obsolete project ignored-build gates; native Git staging deployments are triggered.
- [ ] Verify the final source guard and healthy candidate deployments. Original pappycoder sources must be skipped by Vercel.
- [ ] Verify Backend Fluid Compute supports the existing 300-second consumer (first candidate was rejected under the old 60-second setting).
- [ ] Move the existing domains from the pappy7 Vercel account only after the Bonde candidate deployments pass checks; keep the old projects serving traffic until handoff. Verify staging/main health and the unchanged live wishlist after the move.
- [ ] Verify automatic queue activation on the published backend release.

## Keeping both GitHub copies current

`origin` remains the original `pappycoder` repository. `bonde` is the public organization repository and the Vercel deployment source. Publish reviewed `main` and `staging` refs to both remotes. This is not a background GitHub-to-GitHub mirror: edits made through one GitHub website do not automatically copy to the other. Never use force pushes or mirror-prune to synchronize the copies.

Run local checks and inspect public history before publishing new changes. Application credentials stay in private `.env.vercel.json` files, Vercel environment settings, or encrypted GitHub secrets; they must not enter commits or build artifacts.

## External validation

Provider acceptance requiring disposable accounts remains deferred; no live payments, OTP/KYC submissions, push sends, store signing or app distribution are part of this rollout.
