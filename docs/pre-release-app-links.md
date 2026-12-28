# Pre-release www app links

This branch prepares browser fallback pages for HTTPS `www.usebonde.com` links. It does not deploy, publish to app stores or verify signing identities.

The initial exact read-only paths are in `src/config/public-app-links.json`: Home, Wallet, Cards, Transactions, Notifications, Approvals, Profile and Settings. Keep this list aligned with the mobile Flutter contract and Android exact-path declarations. Detail/action/auth/API/callback paths are not claimed by this first scope.

`/app/[...path]` renders the same generic page for approved destinations. It does not fetch account information, reflect URL parameters or IDs, capture credentials, open an app automatically or offer unconfigured store links. Visit website and Get help lead to `/` and `/contact`. Unknown paths return404. The app-link proxy strips queries with a same-origin redirect before rendering; fragments are not sent to the server. Responses have no-referrer and noindex/nofollow policy.

Association files are deliberately absent from served website paths until actual Android signing and Apple application identifier inputs are verified. Documentation-only templates are kept in the mobile audit, outside this website's public directory. Do not deploy their placeholders or use a debug fingerprint for the production host.

## Local checks

```sh
npm run lint
npx tsc --noEmit
npm run build
npm run start -- -p 4311 -H 127.0.0.1
# In another terminal:
npm run test:app-links
```

The HTTP checks accept only a loopback preview URL (`APP_LINK_TEST_BASE_URL`) and use GET/HEAD. In the audit environment Turbopack's worker port was blocked; `npm run build -- --webpack` passed using Next's supported alternative compiler. No build or deployment configuration was changed for that environment issue.

The mobile audit records the local results and before/current-public404 versus after/local-preview images. Native signed-build association and actual OS launch acceptance remain deferred; store publication is a separate action and outside this preparation.
