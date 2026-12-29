# Jake Cuenca — Portfolio

A static GitHub Pages portfolio with an unchanged split landing and two destination pages.

- [Developer](https://jlcuenca00.github.io/developer/): original black/red, bold-type design, projects, profile, capabilities, education, résumé, and contact.
- [Photography](https://jlcuenca00.github.io/photography/): original black/blue image-led design and 30 landscape photographs, with uniformly sized thumbnails and a keyboard-accessible lightbox.
- [Certificates and badges](https://jlcuenca00.github.io/developer/credentials/): separate searchable collection. The portfolio links to it in a new tab.

The December 30 revision uses the pre-rebuild design as its reference, replacing the rejected cream/serif treatment. Page-specific `refinement.css` files hold the scoped refinements. Historical page scripts remain compatible; the landing page and shared files are untouched. See DECISIONS.md for the rationale and design-skill sources.

## Credentials

Add a `.record` article in `developer/credentials/index.html` with its title, issuer, and real credential link. Set `data-issuer` to the issuer name and `data-search` to the lowercase title and issuer. Search, issuer choices, and counts derive from these records automatically. All links render without JavaScript; search and filters are optional enhancements. For local PDF destinations, use `../assets/certificates/filename.pdf`.

## Run and verify

No build step is required. Serve the repository with `python3 -m http.server 4173`. For browser checks, install `playwright` and `@axe-core/playwright`, then install Chromium using `npx playwright install chromium`. Run `node .github/scripts/rebuild-check.cjs` while the server is running. The dedicated workflow runs these checks on relevant pushes. The original whole-site accessibility audit remains separate.

The résumé and certificate PDFs stay in `developer/`; photographs are local under `photography/images/frames/`, with source provenance in `photos.json`.
