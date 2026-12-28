# Bonde Web deployment configuration

The single cross-project rollout checklist and current verification results are maintained in the [Backend deployment audit](https://github.com/Bonde-Technologies/Bonde-Backend/blob/main/docs/deployment/README.md).

- Deployment source: `Bonde-Technologies/Bonde-Web`.
- Preserved original: `pappycoder/Bonde-Web`. The workspace `origin` and GitHub CLI default publish only to Bonde. The `pappycoder` remote is manual-only; there is no automatic replication back. GitHub Actions is disabled on the original.
- Staging selects Preview configuration; main selects the approved pre-release sandbox configuration.
- Private `.env.vercel.json` values stay outside Git and deployment uploads.
- Mobile signing, store distribution and deferred provider acceptance remain deferred.
- Existing Bonde Vercel project: `prj_8cqmOCckwz7SxN9NsmKj7CcAZMqL`.
- Native Git builds run only for the configured Bonde source on `staging`/`main`. The original pappycoder source is skipped, protecting the old pappy7 projects during handoff.
- Native GitHub deployment records are enabled; the legacy Actions deployment job stays disabled.
- Domains remain on pappy7 until the replacement candidates are healthy and the controlled handoff is verified.
- `NEXT_PUBLIC_SITE_MODE=waitlist` remains the hosted default. The approved four-field form is unchanged; the existing `landing` switch remains available. Preview canonical URLs use `https://staging.usebonde.com`.
- Both production build modes and all 34 HTTP boundary/app-link tests pass.
