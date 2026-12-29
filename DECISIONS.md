# Decision Log

## 2026-12-18 — Google Skills course badge

- Add Introduction to Generative AI to the Developer portfolio’s existing credential folio using the same card layout.
- Link directly to the official Google Skills award page for badge 30422400; identify it as a course badge rather than a PDF certificate.
- Use the recipient name shown by the issuer. Omit the issue date because the public page did not expose one in the retrieved content.
- Update the section wording to cover certificates and badges, and document the badge in the README.
- Validation: verified the official award title and recipient; checked both badge links, safe new-tab attributes, and the card’s accessible label.

## 2026-12-18 — Claude Academy completion badge

- Add Building effective human-agent teams (beta) to the existing credential folio, linking to the official verification page.
- Preserve the issuer-displayed recipient name, Jake Kevin, and issue date, 18 December 2026. Identify it as a completion badge and retain the course’s beta designation.
- Reuse the existing card layout and safe new-tab verification links.
- Validation: read the verified completion badge on Claude Academy; checked the unique card insertion, both official URLs, accessible label, and new-tab link attributes. Existing credential cards are preserved.

## 2026-12-29 — Rebuild Developer and Photography; preserve the landing

### Scope and architecture

- Preserve `index.html`, `landing-style.css`, `landing-script.js`, `accessibility.css`, shared `assets/`, and `fonts/` byte-for-byte. The original split entry point, links, and behavior stay intact.
- Rebuild only the two destination pages. Replace their accumulated CSS/JavaScript override chains with one stylesheet and one deferred script per page. Remove superseded page-specific patches to prevent late DOM rewrites and cascade conflicts.
- Keep static HTML/CSS/JavaScript and existing GitHub Pages routes. No framework migration, build pipeline, or new runtime dependency.

### Developer

- Choose a paper-colored, typography-led layout with burnt-orange accents, large project previews, a readable profile, compact tools and credential sections, and direct résumé/contact actions.
- Showcase Money Tracker, Fourfold, and Wordspace. Verify Money Tracker's current repository README before describing its Android beta, offline storage, wallets, and budgets. Use illustrative artwork for Money Tracker rather than implying a fabricated app screen is a screenshot.
- Remove government-system deployment links and screenshots from the visible showcase. Do not modify or newly publish underlying government project materials; historical assets already in this repository remain unchanged.
- Preserve the existing résumé, certificate PDFs, and official verification URLs. Display all ten credentials, including the two Cisco entries previously inserted by a legacy script.
- Keep education readable and retain earlier education in a native disclosure. Remove decorative node selectors, custom cursors, continuous canvas loops, and placeholder-heavy layouts.

### Photography

- Choose a separate warm-charcoal/cream/burgundy visual identity, serif typography, full-proportion gallery images, and staggered editorial spacing.
- Preserve all 37 existing Flickr photographs. Download the same existing image URLs into `photography/images/frames/`; record their provenance, dimensions, and visually checked alt descriptions in `photos.json`. Avoid a third-party gallery script or runtime Flickr dependency.
- Start with 12 photographs and provide expansion to all 37. Offer editorial/contact-sheet layouts. Use static image links so the full collection remains usable without JavaScript.
- Use a native modal dialog for full-image viewing, with previous/next wrapping, arrow keys, Escape, focus restoration, and touch swipes. Preserve reduced-motion support and native document scrolling.
- Remove nonfunctional film cards and unverified equipment listings. Keep filmmaking in the biography without inventing videos, dates, or playable media.

### Validation and delivery

- Passed browser checks at 320, 390, 768, 1440, and 1920 pixels for both rebuilt pages: no horizontal page overflow or uncaught JavaScript errors.
- Passed automated axe WCAG 2/2.1/2.2 A/AA checks on each rebuilt page at 320 and 1440 pixels, after correcting contact contrast and accessible link names.
- Passed mobile menu open/close/anchor navigation; gallery layout selection; 12→37→12 expansion; image wrapping at both ends; keyboard close, dialog focus, and focus restoration; reduced-motion styles; and JavaScript-disabled navigation/full-gallery behavior.
- Reviewed desktop and mobile screenshots. Verified local photographs, résumé, certificates, anchor targets, and the absence of missing local asset references.
- Confirmed protected landing/shared files have no diff against base commit `2c9793b0706c53bb38e9d848f3c80956faece1d8`.
- The original whole-site axe audit identifies pre-existing `label-content-name-mismatch` findings on the landing's two path links. Leave these documented and unchanged under the explicit landing-preservation requirement; do not weaken the existing audit.
- Add a dedicated pull-request/push workflow for rebuilt-page checks while preserving the original whole-site audit and its findings.
- Save this rebuild on a review branch and open a pull request. Keep production unchanged until the rebuild is reviewed.

## 2026-12-30 — Publish portfolio iterations for live review

- The owner explicitly authorized publishing this rebuild and subsequent requested portfolio changes after validation, so they can review the live site and request the next revision.
- Use the existing GitHub Pages deployment. Do not pause at a draft pull request or request separate publishing approval for routine portfolio iterations covered by this authorization.
- Continue preserving the split landing page unless the owner explicitly changes that scope. Maintain this decision log and check changes before publishing.
- The rebuild's dedicated GitHub Actions browser checks passed on commit `1e494c6e66415edc204a94f5c05473d2f0f7eebc` before publication.

## 2026-12-30 — Return to the original design direction; separate credentials

- The owner rejected the cream/serif rebuild. Use the earlier pages at `2c9793b0706c53bb38e9d848f3c80956faece1d8` as the design reference: black backgrounds, heavy Archivo typography, red developer and blue creator identities, original project/profile/education compositions. Preserve the split landing exactly.
- Consulted Anthropic's Frontend Design skill and Leonxlnx's Taste Skill directly from their official repositories. Apply their brief-first approach, restraint, readable type, original imagery, responsive inspection, and clear navigation. The supplied reference takes precedence over generic aesthetic prescriptions or section quotas.
- Restore the original destination-page layouts and their behavior; refine typography, navigation contrast, and image presentation. Remove the rejected cream palette, serif accents, decorative star, and marketing-style copy. Retain all 37 original photographs as local files.
- Make certificates and badges the deliberate structural change: a dedicated `/developer/credentials/` page opened in a new tab from the portfolio. Keep the home section a compact doorway rather than an ever-growing certificate wall. Preserve all ten real entries and verification destinations.
- Add client-side title/issuer search, issuer selection, result counts, and an empty state. Render all credential links statically so the collection works without JavaScript; the search controls appear only when enhanced. Use a repeating list rather than large paper-card facsimiles, so additional credentials do not enlarge the portfolio homepage.
- Retain prior corrections to nonfunctional film links and outdated equipment claims. The original page design is the reference, not permission to restore misleading content.
- Publish after checking, under the owner's standing authorization. No change to landing or shared styles/assets.

Design sources: https://github.com/anthropics/skills/tree/main/skills/frontend-design and https://github.com/Leonxlnx/taste-skill/tree/main/skills/taste-skill.

Validation for this revision: browser checks passed at 320, 390, 768, and 1440px on both original-reference destination pages and the independent credentials page. Confirmed all 37 gallery frames and lightbox Escape behavior; no page overflow or uncaught script errors. Credentials passed automated WCAG A/AA checks at all four widths, including title search, issuer filtering and empty results. Reviewed desktop/mobile screenshots. Protected landing/shared files have no diff.

## 2026-12-30 — Compact content while preserving editorial variation

- The owner identified excessive section/image scale, especially on photography. Their explicit choice is to preserve editorial variation while shrinking images and gaps; do not replace it with a uniform contact sheet.
- Reviewed Vercel Web Design Guidelines and its bundled rules, wshobson Responsive Design, and UI/UX Pro Max's priority guidance. Apply fluid sizing, content-based section heights, natural image proportions, readable text, keyboard interaction and touch targets; keep the existing visual identity rather than adopt catalog styling. Additional skill research is guidance, not a reason to migrate the vanilla stack to React/Next.js.
- Root causes: photography's 100svh hero, 90svh about, 76svh contact, large viewport-based padding, 8/12 and 12/12 image spans, plus full-width landscape defaults on phones. Developer also has large poster minimum heights and section spacing.
- Reduce hero/heading scale and section padding without scaling the whole document or shrinking body text. Gallery retains 12-column editorial spans on desktop and six underlying tracks on phones: landscape, featured, and portrait images have different compact spans. Keep uncropped natural image ratios and the existing full-image lightbox.
- Preserve all 37 photos, all original interactions, the dedicated searchable credentials page, the split landing, and shared assets. Make changes within the existing page-scoped refinement files; use explicit specificity to override late legacy layout layers without adding another stylesheet.
- Sources: https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines ; https://github.com/wshobson/agents/tree/main/plugins/ui-design/skills/responsive-design ; https://github.com/nextlevelbuilder/ui-ux-pro-max-skill .
- Browser inspection also found a chapter heading reserving 48–74vh before the photo collection. Remove that minimum height and its oversized decorative index numeral; retain a compact section heading so images appear sooner.
- Keep the existing Index view distinct from the editorial default. Remove scroll-reveal opacity delays from gallery frames so compact browsing never produces blank tiles while waiting for old large-section animation thresholds.

- Measurement with all gallery images loaded: at 390px wide, editorial gallery height decreased from 8,717px to 3,400px (about 61%); at 1440px, from 13,849px to 7,556px (about 45%). These compare the same 37 photographs with their natural proportions, not removed content. Reviewed phone/desktop screenshots and checked overflow at 320, 390, 768 and 1440px.

- Final regression checks passed for developer, photography and credentials at 320, 390, 768 and 1440px: no horizontal overflow or script exceptions; editorial/index switching, visible thumbnails, 37 images, full-image viewer, Escape, credentials links/search/filter/empty results, and the credential-page automated accessibility checks. Landing/shared files remain untouched.

- Bump the refinement stylesheet query version on both destination pages so repeat visitors receive the compact styles immediately after deployment.

## 2026-12-30 — Uniform landscapes and shared navigation/footer

- Owner supersedes the editorial variation request: show only landscape-oriented photographs and make every landscape tile the same size. Classify from verified local image dimensions: 30 landscape, seven portrait, zero square. Exclude the seven portraits from the gallery and lightbox; retain their original files/provenance as archived assets.
- Replace the active photo array with the 30 landscape entries in the existing collection order, using inspected dimensions and descriptive alt text. Stop loading the old gallery-additions script so it cannot reintroduce removed photographs.
- Uniform 3:2 thumbnail frames, three columns on desktop and two on phones; Index view remains a denser desktop option. Thumbnails may crop the slight ratio differences; the lightbox continues showing complete originals.
- Use one shared header/footer stylesheet and matching semantic markup on developer and photography. Same brand, navigation structure, type, spacing and footer destinations; each page keeps its own in-page targets and current-page indicator. Navigation stays visible on narrow screens without a JS menu. Preserve credentials and résumé access in both footers.
- Update modal background isolation to include the new shared header/footer. Keep landing page untouched and do not load the shared stylesheet there.

- Validation: passed browser checks at 320, 390, 768 and 1440px for developer, photography and credentials. Verified identical landscape tile bounds, all 30 images loaded with landscape natural dimensions, header presence/height, lightbox open/Escape, view switching and credential search/filter behavior. Reviewed mobile screenshots. No script exceptions or horizontal overflow; landing/shared assets unchanged.

## 2026-12-30 — Verify uniform gallery and full-width headers on the published site

- Owner reports mismatched header width/padding and unequal photo sizes, with a screenshot showing the older mixed gallery (including an excluded portrait). A fresh live-browser visit shows the published 30-landscape collection and matching full-width destination headers; the screenshot is consistent with a previous deployment or cached page. Do not claim the screenshot's exact layout was reproduced in the current source.
- Remove superseded editorial span and Index ratio overrides from the photography refinement stylesheet. Keep one uniform 3:2 sizing contract across all dynamically classified gallery frames. Position thumbnail images within their frames so intrinsic image dimensions cannot enlarge a grid item; retain full originals in the lightbox.
- Explicitly reset shared header width, maximum width, margin and line-height. Bump shared CSS, refinement CSS and gallery script versions in the destination HTML to request fresh assets. Preserve the split landing and gallery interactions.
- Strengthen the browser regression check to compare actual header geometry/padding/navigation between destinations, at 320, 390, 768, 1440 and the screenshot's 1848px width. Check tile dimensions before and after every image loads and orientation classes are applied, then check both gallery modes. Include shared chrome CSS changes in the CI workflow path filter.
- Validation: all 15 destination/credentials browser checks passed across the five widths, including loaded-image/orientation sizing, both gallery modes, identical header geometry, no overflow or script exceptions, lightbox/Escape and credential search/filter/accessibility checks. Landing and existing shared assets have no diff. The previous global accessibility workflow has documented pre-existing findings; this revision does not claim a whole-site accessibility pass.

## 2026-12-30 — Restore original navigation font families

- Owner rejects the font substitution introduced with shared navigation. The original developer and photography sources use Archivo Black for the J/C mark and JetBrains Mono for navigation; the shared header/footer incorrectly substituted Manrope. Restore the original families in the shared chrome and keep the approved full-width layout and uniform photo tiles.
- Preserve existing header structure, sizing, spacing, destinations and page content. Version the shared stylesheet in both destination pages.

- Owner clarifies: share presentation, not identical navigation content. Restore the developer's Work/Profile/Tools/History/Certs/Contact destinations and its Photography switch; photography retains Work/About/Contact and only a Developer switch. Remove each page's redundant self-link. Allow section links to wrap at smaller widths, preserving all navigation without horizontal overflow. Adjust regression assertions to check page-specific links and shared width/padding, while allowing content-dependent header height.
- Validation: all 15 browser checks passed at 320, 390, 768, 1440 and 1848px; page-specific navigation, shared width/padding, no overflow, gallery views/lightbox and credential checks passed. At 320px, developer header ends at y=127 and content begins at y=132; all section anchor targets exist. Reviewed the mobile header screenshot and confirmed Archivo Black/JetBrains Mono declarations. Existing gallery sizing and landing files have no diff.

## 2026-12-30 — Restore original uppercase header treatment

- Owner reiterates that only width and spacing should have been unified. The previous correction restored font families but left title-case text and changed font metrics. Restore uppercase display throughout both headers, the original Archivo Black logo sizes/tracking (developer 1rem / -.055em; photography 1.15rem / -.06em), and each page's original JetBrains Mono navigation weight, size and tracking from its pre-shared styles.
- Keep page-specific section links, only the other destination's switch link, full-width geometry, shared padding/gaps and existing photo sizing. Do not alter page body content or footer typography. Bump the shared CSS version.
- Validation: targeted header checks passed for both destinations at 320, 390, 768, 1440 and 1848px: uppercase inheritance, original font-family/logo-size declarations, full viewport width, navigation contained within the header, no page overflow and no overlap with the first content row. Reviewed mobile screenshot. Diff leaves gallery, page content, links, footer rules and landing unchanged.
