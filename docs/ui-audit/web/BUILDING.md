# Website and wishlist builds

Keep the default `NEXT_PUBLIC_SITE_MODE=waitlist` for the live wishlist. The main website is a separate build target, not a replacement homepage deployed by this change.

- `npm run build:wishlist` builds the wishlist plus legal, Contact and read-only app-link fallbacks. Features, How it works and About redirect to the wishlist form; the sitemap excludes marketing pages.
- `npm run build:website` builds the main Figma website. Features and How it works resolve to the actual landing sections. Acquisition links point to `https://www.usebonde.com/#waitlist`.
- Set `NEXT_PUBLIC_SITE_URL` to the target's own origin when deployment is separately authorized. No new main-site origin, hosting switch or deployment was configured here.
- Both commands use `.next`; use separate checkouts or isolated copies when building both targets concurrently. For constrained local watchers use `WATCHPACK_POLLING=true npm run dev -- --webpack`.
- `npm run test:site-boundary` expects separate localhost website/wishlist previews on3404/3405 by default. Override `WEBSITE_TEST_URL` and `WISHLIST_TEST_URL` for other local ports. No production hosts accepted.
- `APP_LINK_TEST_BASE_URL=http://127.0.0.1:<port> npm run test:app-links` checks the existing read-only fallback contract. Signing identities remain deferred.

The source `waitlist-form.tsx` and shared input remain unchanged. Its system font is explicitly isolated from the new Geist mapping. Do not remove that isolation or recolor its controls as part of shared marketing styling.

See the single checklist and S13 gallery for exact-artwork, copy and adaptation approvals still outstanding. No strict pixel-match sign-off or legal/provider acceptance is implied by a successful build.
