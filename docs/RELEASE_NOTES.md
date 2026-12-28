# Release Notes & Project Context: Savitri Flooring (`savitriflooring.com`)

**Company:** Savitri Timbers Pvt. Ltd. (Shri Madhopur / Kanchanpura, Rajasthan, India)  
**Release:** `v0.4.0` — Digital Showroom (28 December 2026)

**Live Website:** https://savitriflooring.com  
**Repository:** https://github.com/quantum-satya/savitriflooring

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

### Sprint 3 (`v0.3.0`): Business Reality, Real Facility Media & SEO
- Aligned all 5 pages with our true import supply chain (**Imported African Teak**, **Canadian Hard Maple**, **Imported SYP** runners) and Shri Madhopur / Kanchanpura manufacturing footprint.
- Added **Supplied & Installed Projects** showcase featuring verified regional supply milestones (multi-stadium Canadian Hard Maple & SYP sub-floor supply across ~7 stadiums in Assam; 6,400 sq.ft Canadian Hard Maple supply in Dehradun) alongside 3 clean placeholder slots (`[Project Slot — To Be Added]`) for the full project register.
- Added **Current Ready Stock & Standard Profiles** table (`19mm/21mm/22mm × 57mm` boards and `45mm × 70mm` SYP runners at `8–10%` kiln-dried moisture) with weekly stock placeholder slots.
- Integrated 4 real facility & machinery photos in `assets/images/manufacturing/` (`teak-flooring-bundles-shri-madhopur.jpg`, `teak-raw-boards-shri-madhopur.jpg`, `holyiso-mbq523a-four-side-planer-moulder.webp`, `jai-modula-j3400-spindle-moulder.webp`) with transparent capability captions.
- Fixed the 6-layer sub-floor SVG cross-section diagram on `systems.html` and added `sitemap.xml` and `robots.txt`.

---

## 3. Sprint 4 — v0.4.0 Digital Showroom · 28 December 2026

### Showroom and technical resources

- The premium showroom homepage introduces indoor sports flooring with a perspective court drawing and original illustrations for badminton, basketball, squash and volleyball. All five pages share the same responsive navigation, typography, colours and company footer.
- The timber catalogue compares Imported African Teak and Canadian Hard Maple (*Acer saccharum*) and lists standard profiles for surface boards and Imported Southern Yellow Pine (SYP) runners. Authentic photographs show timber and machinery at Shri Madhopur / Kanchanpura, Rajasthan. In-house mills work alongside vetted job-work partners.
- Restored mouse and keyboard interaction for the six-layer floor section. Corrected SVG printing by preserving each layer’s dimensions. The timber and systems pages each produce a one-page A4 technical specification in Chrome.
- Restored the BOQ, project inquiry and sample request buttons. Collapsed line breaks had left inline handlers inside JavaScript comments. Deferred scripts now use the shared inquiry helpers to prepare WhatsApp messages and clipboard text. Form submission is configurable independently of sharing.
- Each page has a unique title and description, Open Graph and Twitter/X metadata, and a production canonical URL. The sitemap follows Cloudflare’s extensionless routes. The 1200 × 630 sharing image is a crop of the verified African Teak flooring bundles photograph.

### Acceptance and regression evidence

- Director UAT: homepage 12/12, integrated visual review 16/16, remote review 10/10. The [approved preview](https://55afcb85.savitriflooring.pages.dev/) corresponds to `27f0a10d0da345c821adbcd9cc8533795236344e`.
- Chrome comparisons against `362de50` matched all eight displayed calculator outputs for 360 combinations (2,880 comparisons). Coverage included the six fixed presets, four custom dimensions, both hardwoods, three thicknesses, three wastage allowances and both runner systems.
- Preview checks covered all five pages, legacy redirects, assets, desktop and mobile navigation, diagram interaction, PDF generation and message preparation. External sharing actions were intercepted. Empty endpoints produced no submission requests.

### Known limitations

- Canadian Hard Maple and SYP runners use labeled illustrations pending verified photographs.
- Existing calculator rounding is unchanged. For volleyball, enter custom court dimensions.
- Both external form endpoints remain intentionally empty. WhatsApp and clipboard actions remain available.
- Advanced structured data and marketing integrations are deferred.
