# Content routes

- `index.html`: introduction, public project cards, GitHub and preview links, Journey overview, SEO metadata.
- `css/site.css`: layout, theme, project cards, responsive breakpoints.
- `js/app.js`: project category filters, document previews, scroll effects, interactions.
- `journey/`: individual career documents.
- `resume/resume.html`: resume displayed from the navigation.
- `assets/thumbs/`: existing project and Journey thumbnails.
- `scripts/version-assets.mjs`: run with Node after changing CSS or JavaScript and before publishing. Adds content hashes to asset URLs so returning visitors receive the matching styles and behavior.

Project descriptions were checked against the public `savvy773` GitHub repositories on 2026-10-17. The seven project cards start with the private PRISM Workspace + ERP card (no source link; it points to the Journey case study), then six public repositories, and exclude the profile repository, this portfolio repository, and shared GitHub Actions workflows. Update the card count and date in `index.html` when changing the selection.

The project map groups three AI tools, two automation projects (PRISM and app-yt-subs), and two developer utilities. When moving or adding a card, update its `data-category` and the corresponding map count and bar share in `index.html`. Screenshots for the three latest projects come from their public README images or deployed introduction page.

PRISM, built solo from scratch, is the largest project and the featured solo, from-scratch Workspace + ERP build case study in the introduction and Journey. Its repositories are private and it has no public introduction site, so do not link to one. Its web version is complete (since 2026-10-17); keep that completed status explicit, list only live features as built (as of 2026-11-07 purchase approvals/PO/B-L/shortage/inventory, CS, HR staff and Workspace messages/inquiries are live; production, vouchers/closing, attendance/general affairs and profit analysis are next steps; 49 live ERP screens per `apps/erp/ui/src/menu.ts`), and screenshots in `assets/shots/` are either example data (`실제 화면 · 예시 데이터`) or real screens with every figure, customer/supplier name and order number pixelated (`실제 화면 · … 가림`); never publish unmasked business data, hostnames or emails. List PRISM first in Repositories, followed by public tools; Journey contains the ERP case study and historical work documents without repeating the project cards.

Project cards use compact previews and spacing on desktop, and a thumbnail beside the content on narrow screens. Keep descriptions fully visible and project links available. The main page uses a modern neutral theme (white surfaces, near-black text, indigo and teal accents) follows the phone/PC light or dark setting until the visitor picks one with the topbar toggle (choice stored per browser, applied before first paint); the resume and Journey documents keep their own beige style.

Keep the introduction and summary metrics compact. The PRISM feature shows facts and 2-by-2 development steps, a five-step data-flow strip, a tabbed ERP showcase (7 tabs) and a second Workspace showcase (4 tabs: home, workspace, checklist, marketing) of real PRD screens (figures, part numbers, people names and comment text blurred in the DOM before capture, per-slide `data-badge`; see `assets/shots/`) that cross-fade between tabs, then built features, design points and stack (one column on mobile); five work records use three columns on desktop, two on tablet, and one on mobile, with short summaries and a clear section heading.

Google Fonts links use `display=optional`, not `swap`: a late font swap shifts the layout on first visit (CLS). Keep it on every page.

Pages: `/` (home), `/projects/` (personal projects), `/projects/prism/` (PRISM case study) and `/video/` (video work). Video files live in the R2 bucket `juns-media`, served at `https://media.juns.win/video/` (Range requests work, so seeking and chapters work); posters and captions stay in `assets/video/`. Upload with `wrangler r2 object put juns-media/video/<name>.mp4 --file <file> --content-type video/mp4 --remote` after `ffmpeg -c copy -movflags +faststart`. The head, topbar, footer and dialog sit between `<!-- shared:NAME -->` markers. Edit them in `index.html` only; `node scripts/version-assets.mjs` copies them into the other pages and stamps the CSS/JS versions. Paths are root-absolute (`/assets/…`). The old `/#prismFeatureTitle` link redirects to `/projects/prism/`.

Video page (`/video/`) is a compact card gallery (`.vgrid`, cards ≥280px, several per row like the PRISM marketing gallery): poster with duration badge, kicker, title, short description, tech chips; the PRISM film keeps its chapters inside a `<details>`. Add a new video as one more `.vcard`.
