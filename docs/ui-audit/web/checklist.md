# Web app audit — one checklist

Updated 2026-12-27. **Audit only; no UI or flow implementation yet.** “Wishlist” is the pre-launch waitlist page in the code.

## Settled scope

- The wishlist remains live at **www.usebonde.com** and will be separated from the main website.
- The main website is reviewed independently; do not switch the live homepage or deploy changes.
- Preserve required legal pages and the prepared read-only `/app/...` fallback paths through separation.
- Mobile signing and deployment remain deferred.
- Collect the remaining segment findings here before making implementation changes.

## Coverage and next segment

| Segment | Coverage |
| --- | --- |
| S01 — Live wishlist, signup entry and separation boundary | Initial review completed; findings below remain open. |
| S02 — Main website header/navigation and hero | **Next; not reviewed yet.** Figma contains “Website (Desktop)” and “Landing page(Mobile)”. |
| Remaining landing-page sections | Review in their actual Figma order after S02; exact segment inventory pending. |
| Connected pages: Features, How it works, About and Contact | Routes inventoried; page-by-page Figma review pending. /features was opened only to verify the separation boundary. |
| Shared footer, legal, fallbacks/404 and cross-page/responsive flows | Full review pending. Privacy entry/return checked only within S01. |

**This is not the completed web audit.** Do not treat unreviewed segments as matching Figma. The number of remaining Figma segments is not yet certified.

## S01 — Wishlist and signup entry

**10 confirmed UI/flow gaps**, **3 design/API decisions or approvals**, and **1 responsive review item**. All remain open; none was fixed during this audit.

[Figma vs current live screen](segments/01-wishlist/wishlist-figma-vs-live.jpg) · [Evidence gallery](segments/01-wishlist/index.html) · [Figma owning frame](https://www.figma.com/design/w7wZnCbK6WARyEf8tmW3mI/BONDE?node-id=1436-17010)

| Token at desktop reference | Figma | Current live/local |
| --- | --- | --- |
| Font | Geist | System sans stack; Geist variable is loaded but not mapped to sans |
| Hero heading | 64px / 700; 80px line; width 1024px; 2 lines | 72px / 800; 79.2px line; width 896px; 3 lines |
| Supporting copy | 20px / 30px; width 928px; #C8C8C9 | 18px / 29.25px; width 672px; #9CA3AF |
| Submit action | 418×56px; radius 28px; 16px label | 420×52px; radius 14px; 14px label |
| Action orange | #FF4B00 | #FF5722 |
| Signup fields | Email only | First name, last name, email, phone; all required by API |
| Page/frame height at 1440×1038 viewport | 1038px | 1221px full document |

- [ ] **WEB-001 — Wishlist/main-site separation is not implemented independently** (confirmed flow gap). One Next.js application uses a build-time mode flag to choose only the / homepage. /features renders the main marketing content even in the wishlist build. This is a remaining separation requirement, not authorization to change the live site now. **Close when:** Define and implement an independent main-site boundary while www.usebonde.com remains the live wishlist. Preserve required legal pages and the prepared read-only /app fallback routes. Do not switch the live root to the main landing page.

- [ ] **WEB-002 — Wishlist SEO still advertises main-site routes** (confirmed flow gap). The same sitemap includes /features, /how-it-works and /about in both modes, and robots allows all paths. This advertises main-site URLs from the wishlist build; no claim is made about what search engines have indexed. **Close when:** Make the published sitemap/canonical/robots scope follow the agreed separation. Keep the wishlist and permitted public legal/fallback routes available.

- [ ] **WEB-003 — Join-wishlist CTA fragment has no destination** (confirmed flow gap). The closing marketing CTA links to /#waitlist. Opening that URL reaches the homepage, but document.getElementById("waitlist") is null, so the intended signup scroll target does not exist. **Close when:** Give every join-wishlist CTA a valid destination in the separated wishlist, with the form reachable and focus/scroll behavior verified.

- [ ] **WEB-004 — Geist loads but the page renders the system font** (confirmed ui gap). Live www.usebonde.com and the local preview both expose --font-geist-sans, but computed h1/body controls use the system font stack. globals.css does not bind the Tailwind sans token to the loaded Geist variable. Figma specifies Geist. **Close when:** Wire the intended font token and verify computed type and wrapping across the site, preserving required glyph fallback.

- [ ] **WEB-005 — Hero title size, weight and width differ** (confirmed ui gap). At 1440×1038, live/local h1 is 72px/800 with 79.2px line-height in an 896px-wide box, wrapping to three lines. Figma is Geist 64px/700, 80px line-height, 1024px wide and two lines. **Close when:** Match the measured owning desktop title and recheck responsive wrapping after font correction.

- [ ] **WEB-006 — Supporting copy is narrower, smaller and darker** (confirmed ui gap). Live/local copy is 18px/29.25px, width 672px, #9CA3AF and three lines. Figma is 20px/30px, width 928px, #C8C8C9 and two lines. **Close when:** Match the owning text size, leading, width, color and spacing while retaining readable narrow-screen reflow.

- [ ] **WEB-007 — Email-only design versus four required signup fields** (design api decision). Figma shows one email field. The current live page requires first name, last name, email and phone. The backend JoinWaitlistDto also requires all four, so removing three inputs from the UI alone would break signup. **Close when:** After the full audit, settle email-only collection with a compatible backend contract or approve a designed progressive/details flow. Preserve real signup requirements until that decision is implemented.

- [ ] **WEB-008 — Primary action geometry and label differ** (confirmed ui gap). Figma action is 418×56px, radius 28px, Geist 16px/600. Current action is 420×52px, radius 14px and a 14px/600 system-font label. **Close when:** Match the action tokens at the design viewport and retain text growth, disabled/loading feedback and usable tap/focus targets.

- [ ] **WEB-009 — Email field treatment differs from the pill design** (confirmed ui gap). The Figma email field is 418×56px and pill-shaped with its mail icon/placeholder. Current fields are 54px high with 14px corners, dark rectangular treatment and visible labels. Field-count requirements are tracked separately in WEB-007. **Close when:** Match the owning field surface, icon alignment and geometry for whichever signup flow is approved; retain accessible labels and validation relationships.

- [ ] **WEB-010 — Wishlist accent uses a different orange** (confirmed ui gap). Figma action fill is #FF4B00. The wishlist uses a separate #FF5722 accent for its submit/social controls. **Close when:** Use the owning Figma tokens for each wishlist surface/state; preserve the actual backdrop artwork rather than replacing every orange in the artwork.

- [ ] **WEB-011 — Desktop composition and footer no longer fit the reference frame** (confirmed ui gap). The 1440×1038 live viewport produces a 1221px-tall page. The logo/hero positions, expanded form footprint, backdrop crop, social size/position and footer rhythm visibly differ from the 1038px Figma frame. Vertical scrolling on small phones alone is not classified as a defect. **Close when:** Restore the measured desktop composition after the font/form decision, then preserve natural scrolling and reflow on short/mobile screens.

- [ ] **WEB-012 — Extra legal/contact links and signup reassurance copy** (design approval). Current wishlist adds Privacy, Terms, Contact and a no-spam/unsubscribe statement beyond the reference frame. Required legal accessibility and mobile legal links must remain supported through separation. **Close when:** Approve their visual placement and wording as deliberate extensions, or provide an updated frame. Keep legal destinations available.

- [ ] **WEB-013 — Web success, duplicate and error feedback need a reference/approval** (design approval). The form implements an inline success/duplicate card and error/loading states. The Figma “Thank you for joining the waitlist” selection is an email template, not evidence for a missing web modal. The matching backend confirmation template and mail call exist in source. Successful signup, email delivery and server-error states were not executed. **Close when:** Review/approve the actual website feedback states and reconcile the confirmation email separately. Do not invent a missing modal or claim email delivery passed.

- [ ] **WEB-014 — Responsive wishlist variants need explicit design reconciliation** (responsive review). Verified widths 320, 390, 768 and 1024px show no horizontal document overflow. Narrow h1 is 24px, tablet 60px, desktop 72px; the extra fields create long vertical pages. The two located wishlist hero frames are desktop 1440×1038; no dedicated small-screen wishlist frame was identified in this scoped search. **Close when:** After desktop corrections and the remaining Figma inventory, review compact/mobile/tablet and large-text/keyboard behavior against any dedicated frames or approve the adaptation.

## Checks and limits

- Read-only live homepage observation; no live form submissions.
- Existing local production build reviewed; key typography/form observations independently confirmed on live homepage.
- Only an empty local form was submitted: first-name error and focus verified; client validation returns before API request.
- Local privacy navigation and main /features route observed; shared legal header already returns to wishlist and does not expose a full marketing navigation menu.
- No horizontal document overflow at four confirmed responsive sizes.
- A viewport attempt targeting a non-current preview did not apply. Incorrect preliminary captures/metrics were replaced; final responsive records verify actual width/height before saving.

The Figma welcome-email frame corresponds to an existing backend email template. Its presence does not prove delivery. No valid signup, message or email was sent. The inline web success/duplicate states are source-reviewed, not live-verified. No dedicated mobile wishlist frame was established by the scoped search; responsive screenshots are evidence of the current adaptation, not pixel sign-off.

The browser viewport override was reset. Original Figma export and actual website captures are retained. Local screenshot widths can exclude the vertical scrollbar (for example, 1425px content in a 1440px viewport). The comparison shows full documents without clipping the extra live-page height.
