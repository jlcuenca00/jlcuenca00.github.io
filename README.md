# Jake Cuenca — Portfolio

A portfolio with two independent sides, reached through the original split landing page.

- **[Developer](https://jlcuenca00.github.io/developer/)** — interface design, personal software projects, background, tools, credentials, résumé, and contact.
- **[Photography](https://jlcuenca00.github.io/photography/)** — 37 original photographs, an editorial gallery, a contact sheet, and a full-screen image viewer.

## Design and structure

The developer side uses a paper-colored background, dark typography, and burnt-orange accents. Money Tracker has illustrative project artwork; Fourfold and Wordspace use existing screenshots of the actual apps. Money Tracker links to its source and is identified as an Android beta.

The photography side uses warm charcoal, cream, and burgundy, with serif typography and staggered image layouts. All gallery photographs retain their full proportions. The initial collection contains 12 frames; the full collection is available through “See the full collection.” The viewer supports previous/next controls, arrow keys, Escape, and horizontal swipes. A native modal dialog manages focus and isolates background content.

The original split landing page and its styles, scripts, shared assets, and fonts are unchanged by the December 2026 rebuild.

```text
index.html                 Original split landing
landing-style.css          Original landing styles
landing-script.js          Original landing behavior
developer/
  index.html               Developer portfolio and credential links
  style.css                One self-contained developer stylesheet
  script.js                Mobile navigation and optional reveal effects
  resume.pdf               Existing résumé
  assets/                  Existing portraits, screenshots, and certificate PDFs
photography/
  index.html               Static gallery markup and native viewer dialog
  style.css                One self-contained photography stylesheet
  script.js                Gallery controls and modal behavior
  photos.json              Photograph provenance, alt text, and dimensions
  images/frames/           Local copies of the 37 existing Flickr photographs
DECISIONS.md               Design and implementation decisions
.github/scripts/
  accessibility-audit.cjs   Existing audit of all three pages
  rebuild-check.cjs        Rebuilt-page accessibility and interaction checks
```

The old developer and photography override layers are removed. Neither rebuilt page loads shared legacy page scripts or styles. The landing page continues to use its original files.

## Content

Selected projects: **Money Tracker**, **Fourfold**, and **Wordspace**. Public government-system screenshots and deployment links are not featured in the rebuilt showcase. Historical assets remain in Git history and the existing asset directory.

The existing résumé, original certificate PDFs, and issuer verification links remain available. Ten credential entries cover Simplilearn, freeCodeCamp, Cisco Networking Academy, Google Skills, and Claude Academy. The Google and Claude awards retain their course/completion badge descriptions.

The photography page uses existing images rather than stock or generated work. Their original Flickr URLs are recorded in `photography/photos.json`. The page serves the photographs locally, without Flickr scripts or runtime requests to Flickr. The static HTML is authoritative for gallery display; if photographs change, update both the HTML and provenance manifest.

Film work is mentioned in the biography. The old placeholder film cards are removed because they had no playable media or confirmed destinations.

## Local development

No framework, build step, or runtime package installation is required. Serve the repository as a static site:

```sh
python3 -m http.server 4173
```

Open `http://localhost:4173/`. Direct `/developer/` and `/photography/` paths also work on GitHub Pages.

Fonts are requested from Google Fonts, with system fallbacks. Gallery content, project links, résumé, and credentials are present in the HTML. With JavaScript disabled, navigation remains visible, the entire photo collection is displayed, and image links open the full-size files.

## Validation

Install the optional browser-audit tools and Chromium:

```sh
npm install --no-save playwright @axe-core/playwright
npx playwright install chromium
```

With the static server running:

```sh
node .github/scripts/rebuild-check.cjs
node .github/scripts/accessibility-audit.cjs
```

A dedicated GitHub Actions workflow runs the rebuilt-page checks on pull requests and relevant main-branch pushes.

The rebuild checks cover both new pages at 320, 390, 768, 1440, and 1920 pixels; automated WCAG checks at 320 and 1440; mobile navigation; collection expansion; layout selection; viewer wrapping; keyboard close and focus restoration; reduced motion; and JavaScript-disabled behavior.

The original whole-site audit also includes the untouched landing page. Its pre-existing `label-content-name-mismatch` findings on the two path links are recorded in the decision log and deliberately not repaired as part of this rebuild. Automated checks do not replace manual accessibility review.
