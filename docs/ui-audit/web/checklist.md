# Web app audit — one checklist

Updated 2026-12-28. **Audit only; no UI or flow implementation yet.** “Wishlist” is the pre-launch waitlist page in the code.

## Settled scope

- The wishlist remains live at **www.usebonde.com** and will be separated from the main website.
- **User-approved exception (2026-12-27): retain the current wishlist form as-is.** Keep its four fields, styling, reassurance copy, feedback states and responsive layout. This UI approval does not verify signup/email delivery. [Approval record](approvals/2026-12-27-wishlist-form.json).
- The main website is reviewed independently; do not switch the live homepage or deploy changes.
- Preserve required legal pages and the prepared read-only `/app/...` fallback paths through separation.
- Mobile signing and deployment remain deferred.
- Collect the remaining segment findings here before making implementation changes.

## Coverage and next segment

| Segment | Coverage |
| --- | --- |
| S01 — Live wishlist, signup entry and separation boundary | Reviewed; current form approved as-is. Remaining surrounding-page/separation findings stay open. |
| S02 — Main website header/navigation and hero | **Reviewed:** 9 confirmed gaps and 3 pre-release/design decisions; no implementation. |
| S03 — From Request to Done | **Reviewed:** 6 confirmed gaps and 1 product-copy decision; no implementation. |
| S04 — More Than a Wallet | **Reviewed:** 6 confirmed gaps and 1 copy/product decision; no implementation. |
| S05 — One Wallet / Cards With Purpose | Reviewed:2 confirmed gaps and2 reconciliation items; full off-screen variant identity/mobile behavior remain open in WEB-043/044. |
| S06 — AI / Beyond Manual Payment | Reviewed:1 missing-section UI gap and1 copy/product decision; no implementation. |
| S07 — FAQ / A few things worth knowing | Reviewed:2 confirmed gaps and1 content/design decision; missing answer references/support intent remain WEB-049. |
| S08 — Closing CTA | Reviewed:2 confirmed UI gaps; existing WEB-003/024/026 cover acquisition/store decisions. |
| Remaining landing-page sections | **Next: shared footer**. Desktop Prcing layer still needs visible-content/scope inventory; no pricing requirement inferred from name alone. |
| Connected pages: Features, How it works, About and Contact | Routes inventoried; page-by-page Figma review pending. /features was opened only to verify the separation boundary. |
| Shared footer, legal, fallbacks/404 and cross-page/responsive flows | Full review pending. Privacy entry/return checked only within S01. |

**This is not the completed web audit.** Do not treat unreviewed segments as matching Figma. The number of remaining Figma segments is not yet certified.

## S01 — Wishlist and signup entry

**8 open confirmed UI/flow gaps**, **1 open footer-design decision**, **1 responsive review item**, and **4 approved form exceptions**. No implementation changes. The original S01 gallery records the pre-approval comparison; this checklist and the approval record supersede its form-gap recommendations.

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

- [ ] **WEB-004 — Geist loads but the page renders the system font** (confirmed ui gap). Live www.usebonde.com and the local preview both expose --font-geist-sans, but computed h1/body controls use the system font stack. globals.css does not bind the Tailwind sans token to the loaded Geist variable. Figma specifies Geist. **Close when:** Wire the intended font token and verify computed type and wrapping across the site, preserving required glyph fallback. Preserve the explicitly approved wishlist form appearance; scope shared font work so it does not silently restyle approved controls.

- [ ] **WEB-005 — Hero title size, weight and width differ** (confirmed ui gap). At 1440×1038, live/local h1 is 72px/800 with 79.2px line-height in an 896px-wide box, wrapping to three lines. Figma is Geist 64px/700, 80px line-height, 1024px wide and two lines. **Close when:** Match the measured owning desktop title and recheck responsive wrapping after font correction.

- [ ] **WEB-006 — Supporting copy is narrower, smaller and darker** (confirmed ui gap). Live/local copy is 18px/29.25px, width 672px, #9CA3AF and three lines. Figma is 20px/30px, width 928px, #C8C8C9 and two lines. **Close when:** Match the owning text size, leading, width, color and spacing while retaining readable narrow-screen reflow.

- [x] **WEB-007 — Email-only design versus four required signup fields** (approved exception). Figma shows one email field. The current live page requires first name, last name, email and phone. The backend JoinWaitlistDto also requires all four, so removing three inputs from the UI alone would break signup. **Decision:** Approved as-is by the user on 2026-12-27; retain existing form. Approval concerns UI/collection design only, not live provider/email validation.

- [x] **WEB-008 — Primary action geometry and label differ** (approved exception). Figma action is 418×56px, radius 28px, Geist 16px/600. Current action is 420×52px, radius 14px and a 14px/600 system-font label. **Decision:** Approved as-is by the user on 2026-12-27; retain existing form. Approval concerns UI/collection design only, not live provider/email validation.

- [x] **WEB-009 — Email field treatment differs from the pill design** (approved exception). The Figma email field is 418×56px and pill-shaped with its mail icon/placeholder. Current fields are 54px high with 14px corners, dark rectangular treatment and visible labels. Field-count requirements are tracked separately in WEB-007. **Decision:** Approved as-is by the user on 2026-12-27; retain existing form. Approval concerns UI/collection design only, not live provider/email validation.

- [ ] **WEB-010 — Surrounding wishlist accents differ; approved form excluded** (confirmed ui gap). Non-form wishlist accents/social treatment use #FF5722 rather than the owning Figma orange. The form and its submit color are now approved as-is. **Close when:** Reconcile only surrounding page/social accents to Figma. Preserve the approved form and original artwork.

- [ ] **WEB-011 — Wishlist surrounding composition differs; expanded form is approved** (confirmed ui gap). Logo/hero placement, backdrop crop, social positioning and footer rhythm differ. The four-field form footprint and resulting additional document height are approved consequences, not defects. **Close when:** Reconcile surrounding composition while keeping the approved form unchanged. Do not force the expanded form into the email-only 1038px frame or remove natural scrolling.

- [ ] **WEB-012 — Extra legal/contact footer placement needs review** (design approval). Privacy, Terms and Contact footer links extend the reference. Signup reassurance copy inside the existing form is now approved. **Close when:** Reconcile/approve footer placement while keeping legal destinations available. Retain approved form reassurance copy.

- [x] **WEB-013 — Web success, duplicate and error feedback need a reference/approval** (approved exception). The form implements an inline success/duplicate card and error/loading states. The Figma “Thank you for joining the waitlist” selection is an email template, not evidence for a missing web modal. The matching backend confirmation template and mail call exist in source. Successful signup, email delivery and server-error states were not executed. **Decision:** Approved as-is by the user on 2026-12-27; retain existing form. Approval concerns UI/collection design only, not live provider/email validation.

- [ ] **WEB-014 — Responsive wishlist variants need explicit design reconciliation** (responsive review). Verified widths 320, 390, 768 and 1024px show no horizontal document overflow. Narrow h1 is 24px, tablet 60px, desktop 72px; the extra fields create long vertical pages. The two located wishlist hero frames are desktop 1440×1038; no dedicated small-screen wishlist frame was identified in this scoped search. Current form reflow is included in the user approval; surrounding page/type responsiveness remains to reconcile. **Close when:** Review only remaining surrounding page/type adaptations and keyboard/large-text behavior. Keep approved form layout and natural vertical scrolling.

## S02 — Main website header, navigation and hero

**9 confirmed gaps (7 UI, 2 flow)** plus **3 design/pre-release decisions**. Shared font issue WEB-004 is cross-referenced, not counted twice. All S02 items remain open; no fixes made.

[Desktop comparison](segments/02-header-navigation-hero/desktop-figma-vs-current.jpg) · [Mobile comparison](segments/02-header-navigation-hero/mobile-figma-vs-current.jpg) · [Evidence gallery](segments/02-header-navigation-hero/index.html) · [Figma desktop owner](https://www.figma.com/design/w7wZnCbK6WARyEf8tmW3mI/BONDE?node-id=1381-20472) · [Mobile hero](https://www.figma.com/design/w7wZnCbK6WARyEf8tmW3mI/BONDE?node-id=1654-56282)

The current main-site captures come from an isolated local `landing` preview with source byte-identical to this branch. They are **not the live wishlist**. No `.env` files or secrets were copied. Backend proxy points to an unused local port; only read-only navigation was exercised. Dev Tools indicator in captures belongs to Next development mode, not the product. Browser viewport override reset after checks.

- [ ] **WEB-015 — Header shell, placement and control styling differ** (confirmed ui gap). Figma has an inset rounded glass header inside the hero, orange logo, centered navigation and a large orange pill action; mobile uses a rounded shell and orange pill hamburger. Current header is a full-width sticky 65px bar, with a smaller rounded-rectangle action and a plain 32px mobile icon. **Close when:** Reproduce the owning desktop and mobile header shells, spacing, action and menu treatment; preserve accessible navigation and an explicit responsive breakpoint. Sticky behavior itself is not disproved by a static frame.

- [ ] **WEB-016 — Primary navigation and FAQ destination are absent** (confirmed flow gap). Figma desktop has “How it works”, “features”, “FAQ”. Current desktop has no section links; expanded mobile navigation has only Get started. Existing features/how-it-works IDs are present; no faq ID/FAQ section exists in the current landing page. **Close when:** Restore appropriate section navigation on desktop and mobile, create the intended FAQ target during its segment, and verify scroll/focus/active behavior. Preserve the live wishlist boundary; do not expose main-site links there.

- [ ] **WEB-017 — Hero headline, supporting copy and introduction badge differ** (confirmed ui gap). Figma says “The AI Wallet / Protects Your Money” with the “Meet BONDE / A smarter way to manage your money” desktop badge and copy “Let AI handle your finances, make secure payments, and manage your spending, while you stay in control of every decision”. Current title is “Your money, with an AI that actually gets you.”, badge “AI-powered money, finally” and different supporting copy. Mobile Figma omits the desktop introduction badge; current mobile retains its badge. **Close when:** Match the owning desktop/mobile wording, badge composition and visibility; keep claims consistent with supported product flows.

- [ ] **WEB-018 — Hero typography, alignment and color hierarchy differ** (confirmed ui gap). Desktop Figma first title line is Geist Regular 72px/100px, centered, with a peach second line. Mobile title is Geist Regular 42px and 110% leading. Current desktop h1 is system sans 60px/60px weight600 in a 512px-wide left column; mobile is 36px/40px weight600, left aligned and white. Shared Geist mapping defect remains WEB-004, not a second root-cause fix. **Close when:** Restore measured title hierarchy, centering and supporting type across reference viewports while retaining natural compact reflow. Cross-reference WEB-004 and isolate the approved wishlist form. Do not copy the suspicious mobile inspector -130% tracking literally without visual reconciliation.

- [ ] **WEB-019 — Hero layout and vertical composition differ** (confirmed ui gap). Figma centers introduction, headline, supporting copy and store actions above overlapping phone artwork. Current lg layout is two columns with left text and a right card, and becomes a long left-aligned stack below lg. At 1440px current next section starts around 716px; Figma hero occupies roughly the first 1022px of the exported landing page. **Close when:** Match centered desktop/mobile composition, spacing, hero bounds and artwork crop; use dedicated mobile frame as the reference and preserve scrolling on short devices. Approximate hero bounds come from the exported image, not a measured inspector token.

- [ ] **WEB-020 — Generic wallet panel replaces Figma app artwork** (confirmed ui gap). Figma uses three overlapping app phone mockups plus a card, showing Home, AI and wallet/card UI. Current ProductPreview is a single generic balance/transaction panel with unrelated layout. This is decorative marketing artwork, not a requirement to connect real financial data. **Close when:** Use the owning Figma assets/composition with responsive sizing, legible cropping and appropriate decorative accessibility. Retain approved assets rather than reconstructing sample account/card details as functional UI.

- [ ] **WEB-021 — Hero backdrop and surfaces differ** (confirmed ui gap). Figma uses a rounded dark hero panel with a warm textured orange glow behind the phones, fine vertical lines and subtle speckling. Current uses a square-edged section with a generic CSS grid and broad top glow on the page background. **Close when:** Match owning backdrop, inset corners, glow placement and layering at desktop and mobile without introducing overflow or obstructing text.

- [ ] **WEB-022 — Main-site action palette and geometry differ** (confirmed ui gap). Current header/hero actions use the shared muted primary token (dark oklch(0.68 0.14 36.57)) and compact rounded rectangles. Figma uses a vivid orange pill header action; hero store actions use store-specific black badges. Current fallback actions add Get started/See features below the copy. Store availability/destination is tracked separately from appearance in WEB-024/026. **Close when:** Match main-site control tokens, dimensions, labels and placement for the agreed pre-release CTA treatment. Keep approved wishlist controls unchanged.

- [ ] **WEB-023 — Mobile disclosure does not dismiss with Escape** (confirmed flow gap). At 390px the menu opens and exposes its Get started link; Escape leaves Close menu and aria-expanded=true. Source has only click toggling and CTA-click dismissal; no Escape handler. This is an interaction improvement, not a claim of a Figma-specified animation or modal requirement. **Close when:** When implementing navigation, support Escape to dismiss and restore focus to the menu button; verify button toggle, keyboard traversal, CTA handoff and state after responsive breakpoint changes.

- [ ] **WEB-024 — Get started destination needs pre-release intent** (design approval). Current header and hero Get started both reach /contact, which renders the general Let’s talk name/email/message form. Figma shows a Get started header action and store-led hero, but a working prototype destination was not established in this audit. Contact may be a deliberate temporary handoff; it is not account creation. S08 also verified closing Get started → /contact → home without submission; intended acquisition destination remains undecided. **Close when:** Choose an explicit honest pre-release destination/label after the audit, normally the separate live wishlist if that is the intended acquisition flow. Do not silently promise account creation or publish the main site.

- [ ] **WEB-025 — Theme selector and light/system variants are app-only adaptations** (design approval). Current main header adds a light/dark/system theme menu. Located Figma desktop/mobile header references show the dark design without a theme selector. No light-mode marketing design was established by this segment. **Close when:** Approve retaining a designed theme control and light/system adaptations, or keep the main marketing treatment aligned to the dark reference. Wishlist form approval does not approve unrelated main-site states.

- [ ] **WEB-026 — Store badges and release destinations remain deferred** (design approval). Figma hero has Google Play and App Store badges on desktop/mobile. Current StoreButtons returns null with empty URLs (as observed in this no-secret isolated preview); even configured buttons use generic download icons rather than branded badges. Production store URL availability was not inspected, and no store release is authorized. S08 confirms the closing CtaBand has no StoreButtons rendering at all, independently of URL availability. **Close when:** Before eventual launch, supply verified store destinations and owning badge artwork. For pre-release review agree a clear unavailable/coming-soon or wishlist treatment; do not fabricate links or require signing/deployment now.

### S02 responsive and flow checks

- No horizontal document overflow at **320×568, 390×844, 768×1024, 1024×768 and 1440×1100**. Current reflow is functional but does not match Figma’s centered mobile composition. Large-text/zoom, real device rendering and full cross-page keyboard coverage remain for the later shared-flow review.
- Mobile menu open/CTA handoff observed; Escape dismissal gap recorded in WEB-023. Current `Get started` reaches `/contact`; no contact message submitted. `See features` points to `/features` (that route was observed during S01); it is a page link, not the Figma header section navigation.
- Dedicated Figma mobile hero found and exported at **380×739, 2x**. Desktop full landing export retained at **1440×6605**; comparison uses its top 1100px. Reference and current mobile viewport sizes differ and are labeled; these are review comparisons, not pixel-diff scores.
- Mobile inspector reports an implausible **-130%** title tracking value; do not implement that blindly. Visual reference and measured 42px/Regular/110% leading are retained for reconciliation.
- No claim about a missing native store release, a broken Figma prototype, live provider delivery or a requirement to connect decorative artwork to account data.

**S02 handoff:** “From Request to Done” has now been reviewed below as S03. No implementation changes.

## S03 — From Request to Done

**6 confirmed gaps (5 UI, 1 page-flow)** plus **1 product-copy decision**; WEB-027–033. Shared font issue WEB-004 and missing header navigation WEB-016 remain cross-references, not duplicate counts. No application changes.

[Desktop comparison](segments/03-request-to-done/desktop-figma-vs-current.jpg) · [Mobile comparison](segments/03-request-to-done/mobile-figma-vs-current.jpg) · [Evidence gallery](segments/03-request-to-done/index.html) · [Figma desktop section](https://www.figma.com/design/w7wZnCbK6WARyEf8tmW3mI/BONDE?node-id=1509-15182) · [Figma mobile section](https://www.figma.com/design/w7wZnCbK6WARyEf8tmW3mI/BONDE?node-id=1654-56442)

| Aspect | Figma | Current local main site |
| --- | --- | --- |
| Position | Directly after hero | After Features |
| Story | Three purchase/AI-assistance steps | Four account-setup steps |
| Desktop introduction | Left heading, right summary | Centered heading and summary |
| Heading | Geist Medium 48px desktop / 34px mobile; 108% leading | System sans 36px/40px desktop; 30px/36px mobile; weight600 |
| Card layout | Three outlined cards in desktop row; stacked mobile | Four unboxed blocks; 4/2/1 columns by breakpoint |
| Numbers | Large textured orange 1–3 | Small 40px circles 1–4 |
| Desktop section | 1440×810; 100px padding; 48px gap | 514px height at1440px viewport; 96px vertical padding |

- [ ] **WEB-027 — Steps section is in the wrong page position** (confirmed flow gap). Figma places From Request to Done immediately after the hero and before More Than a Wallet. Current landing order is Hero, Features, How it works, Stats and closing CTA. The steps section therefore appears only after the full feature grid. **Close when:** Restore the owning landing-page order during implementation and retest section navigation/anchor positions. Header navigation absence remains WEB-016, not a second missing-link finding.

- [ ] **WEB-028 — Three-step purchase story is replaced by four account-setup steps** (confirmed ui gap). Figma labels this SIMPLE 3-STEP SETUP / From Request to Done and describes a journey from instruction to final payment. Its cards are Tell us what you need, Choose how to pay, Purchase made safely. Current HOW IT WORKS / Up and running in four simple steps instead contains Create your account, Verify your identity, Add money, Spend and track with AI, with different descriptions throughout. **Close when:** Reconcile section heading, eyebrow, summary, count, titles and descriptions with the owning three-step Figma story. Keep actual account onboarding intact elsewhere; this is marketing-section content, not authorization to remove real verification requirements. Resolve provider claims in WEB-033 before final copy sign-off.

- [ ] **WEB-029 — Introduction alignment, hierarchy and typography differ** (confirmed ui gap). Figma desktop has a left title/eyebrow with an orange dot and a separate right summary; heading is Geist Medium 48px at 108% leading. Mobile introduction is left aligned, Geist Medium 34px at 108% leading. Current uses a centered stacked heading/summary on every viewport, 36px/40px weight600 desktop and 30px/36px weight600 mobile, with no eyebrow dot. Shared system-font mapping issue is already WEB-004. **Close when:** Match owning introduction arrangement, title/summary widths, type hierarchy and orange-dot eyebrow on desktop/mobile. Cross-reference WEB-004 rather than creating a duplicate font fix; preserve the approved wishlist form. Figma inspector tracking -200% desktop/-100% mobile is suspect and must be visually reconciled, not copied literally.

- [ ] **WEB-030 — Outlined purchase cards and responsive proportions are absent** (confirmed ui gap). Figma desktop has three substantial rounded outlined cards on a single row, with generous numeral/title/body spacing; its 390px mobile frame stacks three enclosed cards. Current steps are four unboxed text blocks: four columns at 1024/1440px, two columns at 768px and a single column at 320/390px, with 24px gaps and 18px/28px semibold titles. Card title scale, internal padding, texture, border, radius and visual rhythm differ. **Close when:** Restore the three owning card surfaces, internal hierarchy and row/stack composition. Reconcile tablet interpolation without horizontal overflow; retain readable wrapping and natural vertical scrolling on compact/short screens.

- [ ] **WEB-031 — Large textured step numerals are replaced by small circles** (confirmed ui gap). Figma uses large low-glow orange textured 1, 2 and 3 artwork above each card title. Current renders plain 1–4 inside 40px bordered tinted circles with 14px semibold text. Numeral artwork, scale and placement do not match. **Close when:** Use the owning numeral/artwork treatment and preserve the logical step reading order/accessibility. Decorative artwork should not create extra announcements or new interactive controls.

- [ ] **WEB-032 — Section width, spacing, height and surface treatment differ** (confirmed ui gap). Figma desktop section inspector is 1440×810 with 100px padding and a 48px gap; introduction spans 1240px. Mobile inspector is 390×1255, side padding16px, bottom32px and gap32px; top padding is the named spacing-7xl token, whose numeric value was not established. Current desktop section is 514px tall at the 1440px viewport, with 96px vertical padding and content starting at x168.5px; mobile section is 954px tall at390px, with64px vertical padding. Current adds a tinted background and top/bottom rules rather than the continuous dark Figma composition. Heights also reflect the different story/card structure and are not independent fixed-height targets. **Close when:** Reconcile content width, padding, spacing, surface and boundaries with the owning frames after restoring content/cards. Do not force fixed heights on reflowing content; resolve named spacing tokens and check short phones/tablets.

- [ ] **WEB-033 — Instant card/provisioning and payment-safety claims need product reconciliation** (design approval). Figma step2 says Bonde instantly makes a dedicated virtual card or lets the user choose an existing card; step3 promises protected actual bank credentials. Current step2 claims verification unlocks account, wallet and virtual card, all provisioned instantly. This read-only UI audit has not established that either instant-provisioning promise applies unconditionally across KYC, card eligibility and provider states. The earlier mobile scope approved a supported assisted flow with missing integrations recorded. **Close when:** Before final marketing copy sign-off, align this purchase story and qualification wording with the supported assisted flow, card eligibility/approval steps and actual security behavior. Keep provider acceptance, signing and deployment deferred; do not add an automatic checkout or live transaction solely to reproduce the illustration.

### S03 responsive, link and evidence checks

- Checked **320×568, 390×844, 768×1024, 1024×768 and 1440×1100**: no horizontal document overflow. All four current items were visible at capture; current single-column mobile reflow works but differs from the three-card reference. No real-device, large-text or provider sign-off is claimed.
- Direct local `/#how-it-works` resolves to the existing section. Current section contains **zero links/buttons/form controls**, consistent with an informational sequence. No missing per-card click or checkout handoff was inferred from static Figma artwork. The absent header navigation remains WEB-016.
- Read-only isolated `landing` preview; its source files remain byte-identical to the branch. No environment secrets copied, valid forms submitted, accounts opened, cards created or purchases attempted. Backend proxy remains an unused local port. Preview stopped after checks; viewport reset.
- Desktop reference is a crop at `(0,1022)–(1440,1832)` of the retained original S02 landing export, corroborated by the 1440×810 section inspector. Mobile reference is a **canvas screenshot crop**, not an original PNG export: this section has no export preset, so none was added to the shared Figma file. Inspector screenshot and dimensions are retained.
- Current captures are complete section crops from full-page browser images using recorded DOM bounds. Vertical scrollbar can make content375px wide within a390px viewport. Comparison boards preserve the different section heights. A Next.js development indicator appears in some current crops; it is preview chrome, not a product gap.
- An enlarged mobile screenshot was clipped by the browser capture surface despite a1600px DOM viewport. A replacement at1440×1200 captures the complete section; use `mobile-section-fit-inspector.jpg` and `steps-mobile-figma-canvas.jpg` as the full reference. The earlier enlarged image is retained only as inspector evidence, not a complete frame.

**S03 handoff:** “More Than a Wallet” has now been reviewed below as S04. No implementation changes.

## S04 — More Than a Wallet

**6 confirmed gaps (5 UI, 1 accessibility/flow)** plus **1 copy/product decision**; WEB-034–040. Shared font WEB-004 and section-order WEB-027 remain cross-references, not duplicate findings. No application changes.

[Desktop comparison](segments/04-more-than-a-wallet/desktop-figma-vs-current.jpg) · [Mobile comparison](segments/04-more-than-a-wallet/mobile-figma-vs-current.jpg) · [Evidence gallery](segments/04-more-than-a-wallet/index.html) · [Figma desktop Features](https://www.figma.com/design/w7wZnCbK6WARyEf8tmW3mI/BONDE?node-id=1390-23177) · [Figma mobile Features](https://www.figma.com/design/w7wZnCbK6WARyEf8tmW3mI/BONDE?node-id=1654-56462)

| Aspect | Figma | Current local main site |
| --- | --- | --- |
| Heading | More Than a Wallet / DESIGNED TO DO MORE | Everything your money needs, in one app / FEATURES, plus summary |
| Content | Cards, AI Assistant, Budgeting, Control | AI insights, Virtual cards, Transfers, Budgets, Security, Alerts |
| Desktop arrangement | Four asymmetric illustrated panels | Six uniform icon cards; three columns |
| Mobile arrangement | Four illustrated panels stacked | Six compact icon cards stacked |
| Artwork | Blue card/rules strip, AI phone, spending bar, renewal approval preview | Small Lucide icon per card; no images |
| Heading type | Geist Medium48px desktop,34px mobile,108% leading, left aligned | System sans36px/40px desktop,30px/36px mobile, weight600, centered |
| Feature-title semantics | Visual panel headings; implementation semantics not inferred | DIV titles, absent from heading navigation |

- [ ] **WEB-034 — Four feature themes and section copy are replaced by six different cards** (confirmed ui gap). Figma uses DESIGNED TO DO MORE / More Than a Wallet with four numbered themes: Cards that follows your rules, AI that gets things done, Every naira, accounted for, You’re always in control. Current uses FEATURES / Everything your money needs, in one app plus an added summary and six themes: AI money insights, Virtual cards, Instant transfers, Smart budgets, Bank-grade security, Real-time alerts. The feature count, order, descriptions and emphasis differ. The wording “Cards that follows” is verbatim reference copy; grammar can be resolved in copy sign-off. **Close when:** Restore the owning four-theme narrative, labels, order and supporting copy. Reconcile grammar and supported claims in WEB-040 before final text sign-off. Do not remove real product features merely because they are not featured in this marketing section.

- [ ] **WEB-035 — Asymmetric illustrated panel layout is replaced by a uniform icon grid** (confirmed ui gap). Figma desktop uses a narrower Cards panel beside a wider AI/phone panel, with Budgeting and Control panels below. Mobile stacks those four panels in the same narrative order, retaining their illustrations. Current has six equal-purpose cards in a three-column grid at1024/1440px, two columns at768px and one column at320/390px. Panel proportions, height hierarchy and internal composition differ. **Close when:** Reproduce the owning desktop panel spans and mobile stacking, preserving illustration/text balance and natural height. Reconcile tablet interpolation explicitly and keep compact layouts free of horizontal overflow.

- [ ] **WEB-036 — Card, phone, spending bar and approval artwork are missing** (confirmed ui gap). Figma illustrates the four themes with a tilted blue virtual card and rules strip, a large AI phone mockup, an orange Spending Limit progress panel, and an Upcoming Renewal preview with Decline/Approve. Current contains only six small Lucide icons and no image assets inside the feature section. **Close when:** Use the owning artwork/compositions with responsive sizing/cropping and appropriate alternative text or decorative semantics. Mock approval buttons, card details and balances remain marketing artwork; do not turn them into real financial controls or populate real account information.

- [ ] **WEB-037 — Heading alignment, typography and feature-label hierarchy differ** (confirmed ui gap). Figma section heading is left aligned Geist Medium48px/108% desktop and34px/108% mobile, preceded by a small eyebrow with orange dot. Feature panels have orange numbered category labels and larger, lighter-weight titles. Current section heading is centered system sans36px/40px weight600 desktop and30px/36px weight600 mobile; its six cards have compact bold titles and icon badges instead of numbered categories. Shared Geist mapping defect remains WEB-004. **Close when:** Match owning section and panel type hierarchy, alignment, colors, category labels and readable wrapping. Cross-reference WEB-004 without duplicating the font root cause; keep the approved wishlist form unchanged. Inspector tracking values -200%/-100% are suspect and require visual reconciliation rather than literal copying.

- [ ] **WEB-038 — Section spacing, panel surfaces and decorative treatment differ** (confirmed ui gap). Figma desktop Features inspector is1440×1190, padding104px top/bottom and100px sides, gap48px. Mobile is390×1926.8, side padding16px, gap32px and named spacing-7xl top/bottom tokens. Current section is836px tall at1440px and1640px tall at390px, with96px/64px vertical padding respectively, centered max-w-6xl content and24px grid gaps. Current panels are uniform solid raised cards; reference panels use subtle outlines, textures, richer internal spacing and artwork-led backgrounds. Heights reflect different content and are not independent fixed-height targets. **Close when:** Reconcile section/content width, spacing, panel borders/radii, surface contrast, textures and clipping from the owning frames. Resolve named spacing tokens before implementation; retain natural mobile scrolling and avoid hard-coded heights on reflowing text.

- [ ] **WEB-039 — Feature titles are absent from heading navigation** (confirmed flow gap). All six current feature titles are DIV elements from CardTitle, with no h3 or heading role beneath the section h2. The browser accessibility snapshot presents them as ordinary text rather than navigable feature headings. This is an accessibility improvement identified in the UI/flow review, not a semantic property inferred from the static Figma canvas. **Close when:** Give each restored feature panel an appropriate heading beneath the section heading and verify reading order across desktop/mobile. Keep decorative graphics out of duplicate announcements and avoid fake focusable controls in the illustrated renewal preview.

- [ ] **WEB-040 — Feature claims, copy accuracy and illustrated currencies need reconciliation** (design approval). Figma describes card rules/limits/restrictions, purchase assistance with user approval, monthly/card budgets and pause/manage controls. Current copy adds universal-looking claims such as transfers to any bank in seconds, adaptive budget nudges, end-to-end encryption and every transaction confirmed instantly. This UI audit does not establish provider/security acceptance for those promises. Figma also pairs Every naira wording with dollar amounts in artwork and contains grammar such as Cards that follows your rules. **Close when:** Before marketing sign-off, confirm honest wording for supported assisted purchases, card/budget controls, approvals and security/transfer claims; resolve grammar and whether dollar-denominated illustrative amounts under naira copy are intentional. Preserve approval-based assistance rather than inventing automatic retail checkout. Keep provider validation, signing and deployment deferred; no live tests or financial actions are required for this audit.

### S04 responsive, flow and evidence checks

- Checked **320×568,390×844,768×1024,1024×768,1440×1100**: no horizontal document overflow. All six cards were revealed before capture. Current grid reflows3/2/1 columns; that does not constitute a match to Figma’s four-panel design. Large text, real devices and full shared keyboard review remain pending.
- Local `/#features` resolves to the current feature section. It has **zero links/buttons/form controls**. Figma’s embedded card/phone/renewal controls are illustrations; no missing live purchase, approve or decline action was inferred. Header navigation is already WEB-016; page order is WEB-027.
- Isolated local `landing` preview used unchanged source, with no environment secrets copied and API proxy pointing to an unused local port. Only read-only navigation/clicks on informational text were used. No signup/message/card/purchase/provider test performed. Preview stopped and viewport reset after checks.
- Desktop reference is the `(0,1832)–(1440,3022)` crop of the original S02 landing export, corroborated by1440×1190 section inspector. Mobile reference is a complete canvas screenshot crop at55% zoom, not an original PNG export; no export preset was added to Figma. Full inspector image retained.
- Current images are complete section crops from browser full-page captures and recorded DOM bounds. Scrollbar reduces390px viewport content to375px. Comparison boards retain different section heights; they are visual review evidence, not pixel-diff scores. Next.js development indicator visible in some crops is preview chrome and not an app gap.
- User approval of the current wishlist form remains unchanged. This main-site segment does not reopen approved form controls or authorize publishing marketing routes on the live wishlist.

**S04 handoff:** Cards With Purpose reviewed below as S05; remaining reference/behavior details are explicitly tracked there. No implementation changes.

## S05 — One Wallet. Cards With Purpose

**2 confirmed gaps (1 missing UI segment,1 browsing-flow gap)** plus **2 design/product reconciliation items**; WEB-041–044. Missing section styling/content is grouped under WEB-041 rather than counted as many separate defects. **This pass does not certify every off-screen variant or the conflicting mobile prototype behavior.** Those remaining reference details stay in WEB-043/044. No app changes.

[Desktop comparison](segments/05-cards-with-purpose/desktop-figma-vs-current.jpg) · [Mobile comparison](segments/05-cards-with-purpose/mobile-figma-vs-current.jpg) · [Evidence gallery](segments/05-cards-with-purpose/index.html) · [Figma desktop Cards](https://www.figma.com/design/w7wZnCbK6WARyEf8tmW3mI/BONDE?node-id=1514-16442) · [Figma mobile Cards](https://www.figma.com/design/w7wZnCbK6WARyEf8tmW3mI/BONDE?node-id=1654-56496)

| Aspect | Figma | Current local main site |
| --- | --- | --- |
| Section | Separate card-purpose showcase after Features | Entire section absent; generic Virtual cards feature only |
| Visible variants | Standard, Self-Destruct, Merchant-Locked, Time-Locked | No variant collection |
| Mobile inventory | Six offering frames; fifth Category-Locked label exposed; sixth spending-limit description exposed | No offerings to browse |
| Desktop controls | Circular previous/next arrows; right-side peek | No controls |
| Mobile reference | Horizontal row/peek; vertical overflow and delayed-scroll settings need reconciliation | No carousel implementation to test |
| Typography | Geist Medium48px desktop/34px mobile,108% leading | No matching heading; shared font issue WEB-004 |

- [ ] **WEB-041 — Entire card-purpose section and variant presentation are missing** (confirmed ui gap). Figma includes DESIGNED TO DO MORE / One Wallet. Cards With Purpose after More Than a Wallet. Desktop shows individually separated card offerings with artwork, variant badges, titles and explanatory copy: Standard, Self-Destruct, Merchant-Locked and a partially visible Time-Locked card. Mobile layer inventory contains six Card offering children. Current landing has no matching section, collection, variant artwork or copy; its single Virtual cards feature is not this segment. **Close when:** Implement this as one complete section after the feature panels: owning two-line heading, eyebrow dot, separated offering surfaces, artwork, variant labels/descriptions, spacing and responsive composition. Desktop inspector1440×753, padding104px top/bottom and100px sides, gap48px; heading Geist Medium48px/108%. Mobile heading34px/108%, section390×504, side padding16px, top64px, gap32px, bottom spacing-7xl. Treat those as reference measurements, not permission to clip growing text or blindly copy suspect -200%/-100% tracking. Complete the off-screen variant inventory before implementation; see WEB-044. Shared font remains WEB-004.

- [ ] **WEB-042 — Card collection browsing controls and access to off-screen variants are absent** (confirmed flow gap). Desktop Figma has distinct circular previous/next arrows beside the heading, with additional offerings clipped at the right edge. Mobile shows a first full offering and a partial next offering in a horizontal collection. Current landing has no carousel controls or variant collection at all, so no visitor can browse this story. This is missing UI behavior, not a failed attempt to navigate an existing carousel. **Close when:** Once WEB-043 interaction intent is settled, provide accessible controls and a predictable way to reach every offering on mouse, keyboard and touch. Verify focus/labels, beginning/end states, card separation and clipping within the collection without document overflow. Do not make printed card numbers/CVV into real copy/reveal controls or add a financial transaction handoff that Figma has not specified.

- [ ] **WEB-043 — Mobile carousel prototype settings conflict with the visible horizontal composition** (design approval). The mobile Card collection inspector has horizontal flow, width1922px, height278.59px and gap32.74px. Both collection and parent Cards report vertical scroll overflow; collection also has After delay800ms / Scroll to / Instant. Its actual target and intended loop/gesture behavior were not established. Static frame shows a horizontal next-card peek, no desktop-style arrows and a504px fixed-height parent. **Close when:** Reconcile intended mobile horizontal browsing, swipe/controls, end behavior and any automatic movement before implementation. Do not silently implement800ms auto-advance or vertical nested scrolling from these conflicting settings. Any eventual motion must retain user control and reduced-motion support; avoid clipping descriptions at large text. This decision does not authorize editing the Figma file during audit.

- [ ] **WEB-044 — Variant capability claims and off-screen offering copy need final reconciliation** (design approval). Visible Figma copy describes everyday Standard payments, Self-Destruct after a set number of uses, a Merchant-Locked card restricted to a merchant, and Time-Locked activation/expiry. A fifth offering exposes Category-Locked Card in inspector; the sixth exposes spending-limit copy, but its exact title/artwork was not established because off-screen children remain clipped by the parent. Six mobile offering frames were counted; only the first four variants are visually established in the owning section screenshot. No provider capability acceptance was performed. **Close when:** Before implementation sign-off, inspect/confirm complete title, purpose, artwork and copy for all six offerings and align the claims to supported card rules, eligibility and provider behavior. Do not invent the sixth title or promise unsupported restrictions/automatic deletion. Retain sample numbers as decorative marketing content. Keep live provider validation, signing and deployment deferred.

### S05 responsive, flow and evidence checks

- Fresh isolated preview checked at **320×568,390×844,768×1024,1024×768,1440×1100**. Matching section absent at all sizes; no main-content buttons/carousel controls found. Existing page has no horizontal document overflow. **This is not responsive or keyboard sign-off for an absent carousel.**
- Current landing section inventory is Hero → Features → How it works → Stats → closing CTA. No extra card showcase was found in the landing source. Section-order issue WEB-027 and generic-feature discrepancy WEB-034 remain cross-references.
- Desktop reference is crop `(0,3022)–(1440,3775)` from the retained original landing export, corroborated by1440×753 Cards inspector. Mobile is a canvas screenshot crop at107% zoom. No Figma design/export settings changed. Off-screen offerings were inspected through visible layer/inspector UI, not reconstructed from assumptions; sixth title remains explicitly unconfirmed.
- Comparison right side is the **closest existing generic card feature**, not a claimed equivalent section or an invented blank placeholder. Current screenshots are fresh local captures; Figma is left. Development indicator is preview chrome, not a product gap.
- Source in isolated preview was byte-identical to branch. No environment secrets copied; API proxy pointed to unused local port. No valid form, provider/card operation, live transaction or release action performed. Preview stopped and viewport reset.
- Wishlist stays live/separate with its current form approved as-is. Mobile signing and deployment remain deferred.

**S05 handoff:** AI / Beyond Manual Payment reviewed below as S06. S05 off-screen variant and mobile-behavior items remain open on this checklist.

## S06 — AI / Beyond Manual Payment

**1 confirmed missing-section UI gap** and **1 copy/product decision**, WEB-045–046. Layout, typography, rows and artwork are grouped as one complete segment rather than separate missing-component counts. Shared font WEB-004, page order WEB-027 and general acquisition CTA WEB-024 remain cross-references. No application changes.

[Desktop comparison](segments/06-beyond-manual-payment/desktop-figma-vs-current.jpg) · [Mobile comparison](segments/06-beyond-manual-payment/mobile-figma-vs-current.jpg) · [Evidence gallery](segments/06-beyond-manual-payment/index.html) · [Figma desktop AI](https://www.figma.com/design/w7wZnCbK6WARyEf8tmW3mI/BONDE?node-id=1537-16373) · [Figma mobile AI wallet](https://www.figma.com/design/w7wZnCbK6WARyEf8tmW3mI/BONDE?node-id=1654-56557)

| Aspect | Figma | Current local main landing page |
| --- | --- | --- |
| Section | YOUR AI WALLET / Beyond Manual Payment, after Cards | No corresponding section |
| Story | Subscription management, renewal reminders, approved purchases | Small AI money insights feature about spending answers |
| Desktop composition | Left heading/three rows; large right phone/glow | Generic icon card in feature grid |
| Mobile composition | Heading, three rows, phone stacked | Generic compact card only |
| Artwork | AI phone with example actions/composer | Dedicated section artwork absent |
| Heading | Geist Medium48px desktop,34px mobile,108% leading | Matching title absent; shared font already WEB-004 |
| Handoffs | Controls visible inside phone artwork | No live chat/checkout required by this static reference |

- [ ] **WEB-045 — Dedicated Beyond Manual Payment section is missing** (confirmed ui gap). Figma places YOUR AI WALLET / Beyond Manual Payment after Cards With Purpose. Desktop pairs a left introduction and three icon/text rows with a large phone mockup on the right. Mobile stacks the introduction, rows and phone. The rows are Your subscription, taken care of; Never miss a renewal; Tell Bonde what to buy, separated by horizontal dividers. Current landing has no corresponding section or phone artwork; its small AI money insights feature and decorative hero balance preview are different content. The connected /features route has separate AI material but does not fill this missing landing-page segment. **Close when:** Implement this as one complete marketing section in the owning page order, including measured type, eyebrow dot, row icons, copy, dividers, spacing, dark surfaces/glow, phone composition and mobile stack. Desktop inspector1440×1081 with100px padding; mobile390×1387.73 with16px sides,36px gap and named spacing-7xl top/bottom. Heading Geist Medium48px desktop and34px mobile,108% leading. Do not blindly copy suspect -200%/-100% tracking or force fixed height on growing text. Restore readable semantics and responsive artwork without turning illustrated phone controls into a live website chat. Shared font and overall page-order defects remain WEB-004/027.

- [ ] **WEB-046 — AI checkout, subscriptions and mockup capability claims need reconciliation** (design approval). Figma promises recurring subscription-payment management, notifications before renewals and purchase assistance that reviews details and requires approval, then says BONDE’s AI handles the checkout for you. Phone artwork includes Schedule a Payment with automated-transfer wording, Track my spending, Book a flight with itinerary/price-watch wording, and an Ask Bonde anything composer. Earlier approved mobile scope supports assisted merchant checkout/provider-backed bill payments and records missing automatic retail checkout integrations. This audit has not validated automatic checkout, recurring collection, reminder delivery, flight booking or price watch. **Close when:** Before marketing sign-off, align the three descriptions and phone imagery with supported assisted flows, user approval and actual reminder/subscription capabilities. Confirm or qualify automatic-checkout/scheduled-transfer/flight claims rather than implementing new integrations solely to match marketing artwork. Keep provider validation and release work deferred. Preserve visual fidelity using approved truthful copy/artwork; no website chat, financial action, mic access or mobile deep-link CTA should be invented from the illustrated phone controls. Existing Get started/Contact decision remains WEB-024.

### S06 responsive, flow and evidence checks

- Fresh local preview checked at **320×568,390×844,768×1024,1024×768,1440×1100**. Dedicated section absent at every size. Existing landing page has no horizontal overflow; **this is not responsive sign-off for the missing section**. Artwork cropping, large-text layout and real-device rendering remain implementation checks.
- Read-only source and DOM agree: landing consists of Hero, Features, How it works, Stats and closing CTA. Generic AI feature has no links/buttons/inputs; main content has no chat/composer or payment controls. The /features page contains other AI content, inventoried only; its full page audit is still pending.
- Phone screenshot labels such as Schedule a Payment, Book a flight and Ask Bonde anything are **illustrated app UI**. No absent website chat/payment/microphone flow was inferred. No separate external CTA destination was established in this Figma section, so no invented handoff defect was added.
- Desktop reference is crop `(0,3775)–(1440,4856)` of the retained original landing export, corroborated by1440×1081 AI inspector. Mobile is a complete canvas screenshot crop at76% zoom, not an original PNG export; no Figma export settings changed. Heading inspector reports suspect -200%/-100% tracking; reconcile visually instead of copying literally.
- Comparisons show Figma left and the closest existing generic AI feature right, explicitly labeled as a different, incomplete presentation. No mock after-image was created. Development indicator is preview chrome, not a product defect.
- Isolated preview source was byte-identical to the branch; no secrets copied and backend proxy pointed to an unused local port. Only informational text was clicked. No form submission, AI request, account linking, subscription action, notification delivery or financial transaction tested. Preview stopped and viewport reset.
- Wishlist remains live/separate with approved current form unchanged. Mobile signing, provider acceptance and deployment remain deferred.

**S06 handoff:** FAQ reviewed below as S07. Remaining answer/copy/support decisions stay on this checklist; desktop Prcing layer inventory remains pending.

## S07 — FAQ / A few things worth knowing

Reviewed **2026-12-28**. **2 confirmed gaps (1 missing UI segment,1 disclosure/help-flow gap)** and **1 content/design decision**, WEB-047–049. Section styling is grouped as one missing segment; shared font WEB-004 and FAQ header target WEB-016 remain cross-references. No application changes.

[Desktop comparison](segments/07-faq/desktop-figma-vs-current.jpg) · [Mobile comparison](segments/07-faq/mobile-figma-vs-current.jpg) · [Evidence gallery](segments/07-faq/index.html) · [Figma desktop FAQ](https://www.figma.com/design/w7wZnCbK6WARyEf8tmW3mI/BONDE?node-id=1417-22153) · [Figma mobile FAQ](https://www.figma.com/design/w7wZnCbK6WARyEf8tmW3mI/BONDE?node-id=1654-56631)

| Aspect | Figma | Current local landing page |
| --- | --- | --- |
| Introduction | GOOD QUESTIONS. CLEAR ANSWERS. / A few things worth knowing. | Missing |
| Questions | Six rows; first expanded, remaining five collapsed | Missing |
| Desktop arrangement | Left introduction/support, right questions | No corresponding section |
| Mobile arrangement | Introduction, support CTA, questions stacked | No corresponding section |
| Disclosure visuals | Dark expanded panel, orange minus; gray plus and1px rules for closed rows | Missing |
| Help entry | Still have a question? … / Let’s talk | FAQ CTA absent; separate /contact route works |
| Answer coverage | First answer supplied; other five inspected frames have question/icon only | No FAQ answers implemented |

**Question inventory:** What is Bonde?; How does Bonde’s AI spending assistant work?; Can I connect my existing bank accounts?; How does Bonde keep my money secure?; What happens after my free trial?; Can I invite my team?

- [ ] **WEB-047 — FAQ section, six-question content and support invitation are missing** (confirmed ui gap). Figma has GOOD QUESTIONS. CLEAR ANSWERS. / A few things worth knowing., a support invitation and orange Let’s talk pill, plus six questions. Desktop places introduction/support left and questions right; mobile stacks them. What is Bonde? is initially expanded in a dark panel with an orange minus; five other rows show gray plus icons and dividers. Current landing has no FAQ heading, list, answer panel or matching support invitation. **Close when:** Implement the complete owning FAQ segment after AI and before the closing CTA, with approved question/answer copy, measured heading, surfaces, plus/minus treatment, divider rules, support copy and CTA. Desktop inspector1440×745, padding104px top/bottom and100px sides, gap104px; heading Geist Medium56px/108%, width447px. Mobile390×1064,16px sides,32px gap and named spacing-7xl vertical padding; heading34px/108%. Preserve natural reflow as answers grow; visually reconcile suspect tracking rather than hard-code -200%/-100%. Shared font remains WEB-004.

- [ ] **WEB-048 — FAQ disclosure behavior and contextual help entry are absent** (confirmed flow gap). Current landing has no FAQ target, disclosure controls or Let’s talk link. Visitors cannot expand the reference questions or enter help from that section. Existing Get started links do reach /contact, and Contact → Bonde home return works, so this is a missing contextual entry/accordion rather than a broken Contact route. Header FAQ link/target absence is already WEB-016. **Close when:** Provide accessible question buttons with expanded state and answer relationships, correct reading/focus order, keyboard activation and predictable collapse/expand behavior. Match initial first-question-open styling, then explicitly settle single-open versus multiple-open behavior because the static reference does not establish it. Add the approved contextual support destination and verify navigation/return without conflating it with account signup. Coordinate the FAQ anchor with WEB-016; do not count it twice.

- [ ] **WEB-049 — Business/free-trial/team copy, five answers and support destination need confirmation** (design approval). Reference answer describes an intelligent finance workspace for your business and account linking. Questions additionally assume a free trial and team invitations. These do not by themselves establish supported scope for the consumer/assisted app being prepared. The inspected mobile layer inventory contains one Answer under Expanded question; each of the other five Question frames contains only Question text and Expand, with no supplied answer layer. A Figma Let’s talk destination was not established; /contact is an existing working local option, not a verified Figma target. **Close when:** Approve truthful FAQ wording for the intended product, including whether business workspaces, bank linking, trials and teams belong here; provide/approve the five missing answers and final support destination. Confirm desired disclosure behavior and keep answers consistent with supported AI/security/provider behavior. Do not invent trial terms, team capabilities or unsupported integrations to fill the reference. Keep provider acceptance and release deferred.

### S07 responsive, behavior, support and evidence checks

- Fresh isolated landing preview checked at **320×568,390×844,768×1024,1024×768,1440×1100**: FAQ absent, no FAQ anchor/disclosure controls/contextual help link, no horizontal document overflow. **An absent FAQ cannot receive responsive or keyboard sign-off.** No claim that accordion open/close behavior passed.
- Existing Get started → `/contact` opens the Let’s talk form with name,email,optional subject and message. Bonde home returns to `/`. This is a read-only route/return check, not a test of the missing FAQ button. No form entered/submitted, email sent or response-time promise validated. Contact page’s full UI audit remains pending.
- Figma establishes one expanded and five closed rows visually. The inspected mobile Questions hierarchy has exactly one Answer layer; each closed Question exposes only Question text and Expand. No hidden answer text or single-open/multiple-open interaction policy was invented. The support Action inspector did not establish a destination; /contact is a working candidate, not a confirmed prototype link.
- Desktop reference is `(0,4856)–(1440,5601)` crop of the original landing export, corroborated by1440×745 inspector. Mobile reference is a complete canvas crop at72% zoom. No Figma design/export settings changed. Original frame shows business/free-trial/team copy; resolving that is a product-copy decision, not permission to build those features.
- Comparisons show Figma left and the actual current closing area right, labeled **FAQ absent**. No placeholder or after-image was fabricated. Development indicator is preview chrome, not a product defect.
- Figma connection first timed out during automatic permission review; one retry succeeded. The current file also showed a transient saving-connection indicator; no edits were attempted. Static frame/inspector evidence is retained; prototype behavior and support destination are not certified.
- Local preview source was byte-identical to branch; no secrets copied, API proxy unused local port. Preview stopped and viewport reset. Wishlist remains live/separate with approved form unchanged; mobile signing, provider acceptance and deployment stay deferred.

**S07 handoff:** closing CTA reviewed below as S08. Footer follows; desktop Prcing layer inventory remains pending.

## S08 — Closing CTA

Reviewed **2026-12-28**. **2 confirmed UI gaps**, WEB-050–051. Existing acquisition destination WEB-024, pre-release store treatment WEB-026, waitlist fragment WEB-003 and shared font WEB-004 are cross-referenced rather than counted again. No new release/provider approval or application change.

[Desktop comparison](segments/08-closing-cta/desktop-figma-vs-current.jpg) · [Mobile comparison](segments/08-closing-cta/mobile-figma-vs-current.jpg) · [Evidence gallery](segments/08-closing-cta/index.html) · [Figma desktop Final invitation](https://www.figma.com/design/w7wZnCbK6WARyEf8tmW3mI/BONDE?node-id=1489-15881) · [Figma mobile Final invitation](https://www.figma.com/design/w7wZnCbK6WARyEf8tmW3mI/BONDE?node-id=1654-56661)

| Aspect | Figma | Current local main site |
| --- | --- | --- |
| Copy | MAKE ROOM FOR WHAT’S NEXT. / Your finances… Your future… | Ready to make your money make sense? plus paragraph |
| Desktop title | Geist Medium62px/108%,647px wide, off-white, left aligned | System sans36px/40px weight600, centered |
| Mobile title | Geist Medium34px/108%,342px wide, centered | System sans30px/36px weight600, centered |
| Surface/artwork | Rounded textured orange panel; large clipped Home phone | Dark bordered panel, no phone or texture |
| Desktop composition | Text/actions left, phone right | Centered text/action only |
| Mobile composition | Text, two store badges, cropped phone stacked | Text/paragraph/Get started stack |
| Actions | Google Play and App Store badges | Single Get started → /contact; no StoreButtons in closing component |

- [ ] **WEB-050 — Closing CTA copy, type hierarchy and text alignment differ** (confirmed ui gap). Figma has the small MAKE ROOM FOR WHAT’S NEXT. eyebrow and Your finances, in your hand. Your future, on your terms. headline. Desktop title is Geist Medium62px/108%,647px wide and268px tall, off-white #F4F3EF, left aligned in the orange panel. Mobile title is Geist Medium34px/108%,342×148px and centered. Current omits the eyebrow and uses Ready to make your money make sense? with an added explanatory paragraph; heading is system sans36px/40px weight600 desktop and30px/36px weight600 mobile, centered at every size. **Close when:** Match the owning eyebrow, headline, typography, line breaks, color and desktop/mobile alignment. Reconcile the added description and acquisition wording with WEB-024/026 before final sign-off. Reuse the shared font fix WEB-004 while preserving the approved wishlist form; visually reconcile suspicious -200%/-100% inspector tracking instead of copying it literally.

- [ ] **WEB-051 — Closing CTA panel, phone artwork and store-action composition differ** (confirmed ui gap). Figma uses a wide rounded textured orange banner, with desktop text/store badges on the left and a large clipped Home-screen phone on the right. Mobile stacks centered text, Google Play/App Store badges and the cropped phone inside the orange panel. Current uses a dark bordered centered text panel, no phone image or orange texture, and one small muted Get started action. CtaBand does not render StoreButtons at all, so configuring URLs alone would not add closing badges. At1440px current panel1088×290 versus the inspected Figma inner frame1325×500; at390px current panel343×346 versus the tall illustrated reference. **Close when:** Recreate the owning orange surface/texture, panel width/radius/spacing, Home artwork crop, desktop split composition and mobile stack as one segment. Restore the agreed badge/pre-release action treatment under WEB-026 and keep its destinations under WEB-024. Desktop outer section1440×650 with50px sides; mobile390×667 with8px sides and32px top/bottom. Use those as reference measurements, not fixed heights that clip reflowing text. Keep sample balances/card details decorative, not real account data or new financial controls.

### S08 responsive, handoff and evidence checks

- Fresh local closing CTA reviewed at **320×568,390×844,768×1024,1024×768,1440×1100**: no horizontal document overflow. Text and action remain visible with natural vertical reflow. The existing layout works as a layout, but differs from the owning orange/phone design. Reference artwork reflow, large text and real-device rendering remain future implementation checks.
- Closing **Get started → `/contact` → Bonde home** observed without entering/submitting a message. The route is functional; its acquisition intent remains WEB-024. No signup/account creation is proven by visiting Contact.
- Landing-mode closing copy says Create your Bonde account in minutes but leads to Contact; tracked with the existing destination decision. Waitlist-mode source still links to `/#waitlist`; the missing target remains WEB-003, not a new count. No live mode switch or second deployment/build was performed.
- Figma store buttons are absent from CtaBand even if store URLs were later configured. Its visual action placement belongs to WEB-051; unavailable/verified destinations and pre-release alternatives remain WEB-026. Do not fabricate store URLs, deploy, sign or publish in order to close a visual gap. The wishlist stays the live acquisition page with its approved form unchanged.
- Desktop reference is crop `(0,5601)–(1440,6251)` of retained original landing export, corroborated by1440×650 outer section inspector. The inner frame inspected at1325×500 and text group at647×395 (28px gap). Mobile canvas crop is at107% zoom; no Figma design/export settings changed. Title typography/alignments retained in separate inspectors.
- Current images are complete section crops from full-page browser captures and recorded DOM bounds. Scrollbar reduces390px viewport content to375px. Different section heights preserved; no synthesized after-image or pixel-diff score. Development indicator is preview chrome, not a product gap.
- Isolated preview source was byte-identical to branch; no secrets copied, API proxy unused local port. Preview stopped and viewport reset. No valid form, account/card/provider transaction or release action performed. Signing/provider acceptance/deployment remain deferred.

**Next segment:** shared footer — compare brand block, navigation groups, legal/support/social links, copyright and desktop/mobile layout; audit their destinations without sending messages. Remaining desktop Prcing layer inventory and connected-page/shared-flow reviews still need to be completed before the full web audit is closed.

## Checks and limits (S01 evidence)

- Read-only live homepage observation; no live form submissions.
- Existing local production build reviewed; key typography/form observations independently confirmed on live homepage.
- Only an empty local form was submitted: first-name error and focus verified; client validation returns before API request.
- Local privacy navigation and main /features route observed; shared legal header already returns to wishlist and does not expose a full marketing navigation menu.
- No horizontal document overflow at four confirmed responsive sizes.
- A viewport attempt targeting a non-current preview did not apply. Incorrect preliminary captures/metrics were replaced; final responsive records verify actual width/height before saving.

The Figma welcome-email frame corresponds to an existing backend email template. Its presence does not prove delivery. No valid signup, message or email was sent. The inline web success/duplicate states are source-reviewed, not live-verified. No dedicated mobile wishlist frame was established by the scoped search; responsive screenshots are evidence of the current adaptation, not pixel sign-off.

The browser viewport override was reset. Original Figma export and actual website captures are retained. Local screenshot widths can exclude the vertical scrollbar (for example, 1425px content in a 1440px viewport). The comparison shows full documents without clipping the extra live-page height.
