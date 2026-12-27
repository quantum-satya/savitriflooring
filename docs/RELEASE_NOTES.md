# Release Notes & Project Context: Savitri Flooring (`savitriflooring.com`)

**Company:** Savitri Timbers Pvt. Ltd. (Shri Madhopur / Kanchanpura, Rajasthan, India)  
**Current Production Release:** `v0.3.0`  
**Live Website:** https://savitriflooring.com  
**Repository:** `https://github.com`  
**Hosting & Edge Network:** Cloudflare Pages (SSL Active, Automatic Branch UAT Previews)

---

## 1. Project Purpose & Business Model
`savitriflooring.com` is our dedicated B2B digital portal and technical resource hub for **Indoor Sports Wooden Flooring**. It serves a dual market model:
1. **Direct Turnkey Supply & Installation:** Complete hardwood sports flooring execution for indoor stadiums, sports academies, schools, universities, and clubs across India.
2. **Upstream Mill & Sub-Floor Supply Partner:** Bulk manufacturer and supplier of precision-milled sports hardwood boards, kiln-dried sub-floor runners, and resilient elastomer components to major pan-India sports infrastructure contractors.

### Verified Timber Supply Chain & Compliance Standards
- **Sports Teak:** Imported **African Teak** (sourced via direct import and authorized import agents). *Strictly zero references to Burmese Teak or Indian Teak.*
- **Sports Maple:** Imported **Canadian Hard Maple** (*Acer saccharum*) from Canada.
- **Sub-Floor Runners:** Imported **Southern Yellow Pine (SYP)** kiln-dried sleeper runners (`45mm × 70mm`).
- **Manufacturing Base:** Shri Madhopur / Kanchanpura, Rajasthan (in-house four-side planing/moulding and spindle profiling units alongside vetted job-work partners).
- **Engineering Standards:** All systems are engineered and milled to **EN 14904** and **DIN 18032-2** performance specifications (never claim unheld third-party product certifications).

---

## 2. Completed Releases (Sprints 0–3)

### Sprint 0: Infrastructure, DNS & SDLC Foundation
- Initialized GitHub repository (`quantum-satya/savitriflooring`) with `AGENTS.md`, `.gitignore`, and Cloudflare `_headers` (security headers + static asset caching).
- Migrated `savitriflooring.com` and `www.savitriflooring.com` DNS to Cloudflare with active HTTPS/SSL.
- Configured Cloudflare Pages CI/CD so every feature branch automatically generates an isolated UAT Preview URL (`*.savitriflooring.pages.dev`) before merging into `main`.

### Sprint 1 (`v0.1.0`): 5-Page Core Architecture & Interactive Estimator
- Built zero-bloat static architecture (HTML5, modular CSS3, Vanilla ES6 JS):
  - `index.html` (Overview, Sport Disciplines, Material Comparison, Sub-Floor Anatomy)
  - `species.html` (Imported African Teak vs. Canadian Hard Maple vs. SYP specs)
  - `systems.html` (Resilient sub-floor engineering & court standards)
  - `calculator.html` & `js/calculator.js` (Interactive Court & Timber Estimator for BWF Badminton, FIBA Basketball, WSF Squash, Volleyball, and custom areas in `sq.ft`, `sq.m`, `RFT`, and `CFT`)
  - `contact.html` (Manufacturing capabilities & inquiry forms)
- Unified sticky desktop header, mobile drawer navigation with CTAs, `aria-current="page"` accessibility, and 375px mobile responsiveness.

### Sprint 2 (`v0.2.0`): Visual Trust & Scannability Upgrade
- Transitioned content sections to a high-contrast warm ivory/white architectural theme (`#FAF8F5` / `#FFFFFF`) framed by deep charcoal/navy header and footer.
- Added an accessible (`aria-expanded`) 7-question Technical & Installation FAQ accordion covering Indian monsoon humidity stability, `±2mm/3m` concrete flatness tolerances, 7–10 day installation timelines, 4–5 decade re-sanding lifespan, maintenance, and warranty terms.

### Sprint 3 (`v0.3.0` — Current Live Baseline): Business Reality, Real Facility Media & SEO
- Aligned all 5 pages with our true import supply chain (**Imported African Teak**, **Canadian Hard Maple**, **Imported SYP** runners) and Shri Madhopur / Kanchanpura manufacturing footprint.
- Added **Supplied & Installed Projects** showcase featuring verified regional supply milestones (multi-stadium Canadian Hard Maple & SYP sub-floor supply across ~7 stadiums in Assam; 6,400 sq.ft Canadian Hard Maple supply in Dehradun) alongside 3 clean placeholder slots (`[Project Slot — To Be Added]`) for the full project register.
- Added **Current Ready Stock & Standard Profiles** table (`19mm/21mm/22mm × 57mm` boards and `45mm × 70mm` SYP runners at `8–10%` kiln-dried moisture) with weekly stock placeholder slots.
- Integrated 4 real facility & machinery photos in `assets/images/manufacturing/` (`teak-flooring-bundles-shri-madhopur.jpg`, `teak-raw-boards-shri-madhopur.jpg`, `holyiso-mbq523a-four-side-planer-moulder.webp`, `jai-modula-j3400-spindle-moulder.webp`) with transparent capability captions.
- Fixed the 6-layer sub-floor SVG cross-section diagram on `systems.html` and added `sitemap.xml` and `robots.txt`.

---

## 3. Upcoming Roadmap (Sprints 4–5)
- **Sprint 4 (`v0.4.0` — Lead Capture, Printable Spec Sheets & Live Team Data):**
  - Wire `contact.html` forms (Project Consultation & Sample Kit) with static endpoint support + instant **WhatsApp BOQ** pre-filled inquiry links.
  - Connect `calculator.html` results directly to a *"Send Estimate on WhatsApp / Request Official Quote"* action.
  - Add `@media print` stylesheets and *"Print / Save Technical Spec Sheet (PDF)"* buttons on `systems.html` and `species.html`.
  - Add OpenGraph (`og:*`) and canonical SEO meta tags across all 5 HTML pages.
  - Replace `[Project Slot]` and `[Stock Qty]` placeholders once the project team supplies verified records and official sales contact details.
- **Sprint 5 (`v1.0.0` — Institutional Launch):**
  - Add JSON-LD structured schema (`Product`, `FAQPage`, `Organization`), run Lighthouse performance/accessibility audits, and finalize institutional outreach assets.
