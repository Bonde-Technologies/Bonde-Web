# Website and wishlist builds

Keep the default `NEXT_PUBLIC_SITE_MODE=waitlist` for the live wishlist. The main website is a separate build target, not a replacement homepage deployed by this change.

- `npm run build:wishlist` builds the wishlist plus Privacy, Terms, AI Usage Policy, Security, Contact and read-only app-link fallbacks. Features, How it works, About, Guides, Updates and Careers redirect to the wishlist form; the sitemap excludes marketing pages.
- `npm run build:website` builds the main Figma website. Features and How it works resolve to the actual landing sections. Acquisition links point to `https://www.usebonde.com/#waitlist`.
- Set `NEXT_PUBLIC_SITE_URL` to the target's own origin when deployment is separately authorized. No new main-site origin, hosting switch or deployment was configured here.
- Both commands use `.next`; use separate checkouts or isolated copies when building both targets concurrently. For constrained local watchers use `WATCHPACK_POLLING=true npm run dev -- --webpack`.
- `npm run test:site-boundary` expects separate localhost website/wishlist previews on3404/3405 by default. Override `WEBSITE_TEST_URL` and `WISHLIST_TEST_URL` for other local ports. No production hosts accepted.
- `APP_LINK_TEST_BASE_URL=http://127.0.0.1:<port> npm run test:app-links` checks the existing read-only fallback contract. Signing identities remain deferred.

The source `waitlist-form.tsx` and shared input remain unchanged. Its system font is explicitly isolated from the new Geist mapping. Do not remove that isolation or recolor its controls as part of shared marketing styling.

S14 adds original Figma card assets, complete approved pre-release FAQ copy and real footer destinations. Set NEXT_PUBLIC_FACEBOOK_URL only after an actual account URL is supplied; it is hidden by default. Careers/Security Contact subjects are allowlisted; Contact waits for client handlers before enabling submit. Main legal pages include the designed FAQ; wishlist legal pages omit marketing FAQ. See the single checklist and S14 gallery for local verification and remaining visual review. No strict pixel-match sign-off or legal/provider acceptance is implied by a successful build.

S16 completes the consolidated nine-group visual pass. The finishing stylesheet is scoped to website sections and wishlist surroundings; keep the protected form rules unchanged. Original numeral PNG alpha already includes its opacity. Do not apply an additional0.18 opacity or recrop the orange texture over store-badge pixels. All before/after and release limits are in the S16 gallery.

S19 records final visual approval and the user’s explicit decision to retain the existing `NEXT_PUBLIC_SITE_MODE` switch. A separate main-site origin/project is not required for branch integration. Keep the deployed wishlist mode and approved form unchanged; merge through staging/main with CI and do not enable deployment or change environment settings. Hosted access and delivery acceptance remain deferred.
