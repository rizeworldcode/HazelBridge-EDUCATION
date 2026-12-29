# HazelBridge Education Institute — Project Flow, Architecture & Live Handoff Guide

> **For Any AI Agent / Developer Picking Up This Project:**
> Always read this file **before** making edits, adding pages, or changing IDs/routes.
> Whenever you complete a page, change a route/ID, or add a reusable section prop, **you MUST update the "Live Progress Tracker" and "Changelog" at the bottom of this file** so the next agent stays 100% synced.

---

## 1. Tech Stack & Workspace Setup

- **Project Root:** `c:\Users\Admin\Desktop\ady\institute`
- **Framework:** React + Vite + Vanilla CSS (modular `.jsx` + paired `.css` per component/section — never put all code into one file)
- **Linting:** `npm run lint` (`oxlint`, zero-warning/zero-error required)
- **Build:** `npm run build` (`vite build`)
- **UI Philosophy:**
  1. Match user-uploaded screenshots **verbatim** (same headings, eyebrows, card counts, deliverables, meta pills, FAQ items, and CTA button labels).
  2. Never invent or swap out screenshot wording.
  3. Alternate section background surfaces strictly so two adjacent sections never share the same background:
     `Hero (light radial glow)` -> `#f8fafc (surface={true})` -> `#ffffff (surface={false})` -> ... -> `#040814 (dark AiAdviserCta)` -> `<Footer />`.

---

## 2. How Routing & IDs Work (3-File Wiring Rule)

This app uses a custom lightweight SPA router (`RouterContext`) — **not** `react-router-dom`.
Whenever you **create a page**, **rename a route**, or **change a page ID**, you MUST update **all 3 places consistently**:

1. **`src/context/RouterContext.jsx` (`PAGE_TO_PATH` map):**
   - Key = `pageId` (e.g. `'ssbm-global-dba'`)
   - Value = URL path (e.g. `'/programs/ssbm-global-dba'`)
2. **`src/App.jsx` (`PAGE_COMPONENTS` map):**
   - Map the exact same `pageId` to the imported Page component (`'ssbm-global-dba': SsbmDbaPage`).
3. **Navigation / Menu Data (`src/data/doctoralMenuData.js` or `src/data/navigation.js`):**
   - Every clickable mega-menu or nav item MUST include **BOTH** `href` AND `page` matching `pageId`:
     ```js
     {
       title: 'Swiss School of Business and Management (SSBM)',
       description: 'Global Doctor of Business Administration.',
       href: '/programs/ssbm-global-dba',
       page: 'ssbm-global-dba', // REQUIRED — if omitted, SplitMegaMenu & Navbar fall back to Home Hero ('/')!
     }
     ```
   - **Common Gotcha:** If `page` is missing or spelled differently from `PAGE_TO_PATH` / `PAGE_COMPONENTS`, clicking the menu button falls back to `navigate('home', item.href)` and opens the Home Hero section instead of the target page.

---

## 3. Standard Folder Convention

```
institute/
├── PROJECT_FLOW.md               <-- THIS LIVE HANDOFF & FLOW FILE (update every turn!)
├── src/
│   ├── App.jsx                   <-- PAGE_COMPONENTS route registry
│   ├── context/RouterContext.jsx <-- PAGE_TO_PATH URL map & navigate(pageId, hash)
│   ├── components/
│   │   ├── Icons/Icons.jsx       <-- React Icons (react-icons/fa6, hi2, io5)
│   │   ├── UniversityLogoImg/    <-- Contrast-safe university partner logo frame
│   │   ├── Navbar/
│   │   │   ├── Navbar.jsx        <-- Top nav + mobile accordion drawer
│   │   │   ├── NavDropdown.jsx   <-- Programs / Universities dropdown (filters pausedPages)
│   │   │   └── SplitMegaMenu.jsx <-- Doctoral split mega menu (filters pausedPages)
│   │   └── Footer/Footer.jsx     <-- Footer + clickable 5-col directory (filters pausedPages)
│   ├── data/
│   │   ├── pausedPages.js        <-- CENTRAL TEMPORARY PAUSE LIST (hide/restore pages without deleting!)
│   │   ├── universityLogos.js    <-- Partner university logo mapping (`/public/logo/*`)
│   │   ├── doctoralMenuData.js   <-- Doctoral mega-menu categories & items
│   │   ├── footerData.js         <-- Footer directory, US/India offices, legal links
│   │   ├── navigation.js         <-- Top-level nav bar items
│   │   └── <program>Data.js      <-- Structured section copy & FAQ arrays per page
│   ├── pages/
│   │   └── <Program>Page.jsx     <-- Assembles Navbar + main sections + Footer + FloatingActions
│   └── sections/                 <-- Reusable section blocks with paired .css files
```

Every programme page wraps its content in:
```jsx
<div id="top">
  <Navbar />
  <main>
    {/* Alternating sections */}
    <AiAdviserCta ... />
  </main>
  <Footer />
  <FloatingActions />
</div>
```

---

## 4. Reusable `upGrad` / Executive Page Section Contracts

Reuse existing sections inside `src/sections/` and pass the exact expected prop shapes below:

| Section Component | Props & Required Shape | Notes / Supported Variants |
| --- | --- | --- |
| `UpgradHero` | `data: { badge?, eyebrow, title, subtitle, meta?: [{ label, value, icon? }], primaryLabel, primaryArrow?, secondaryLabel, secondaryArrow?, secondaryPage?, secondaryHash? }` | `badge` and `meta` are optional (`AllUpgradPage`). Use `icon: 'calendar'` for calendar icon. |
| `UpgradProgramGrid` | `data: { eyebrow, title, subtitle, cards: [{ id, featured?, tag, institute, title, description, href, page, linkLabel? }] }`, `surface` | 3-column directory grid for `All AcdyOn x upGrad Programmes`. |
| `UniversityPartnersCarousel` | `data: { eyebrow, title, subtitle, cards: [{ id, featured?, bannerTheme?, name, country, description, programs: string[], targetPage, ctaLabel?, logo }] }`, `surface` | 3-up carousel of global university partners (`1–3 / 15`), logo crest/bar/circle/wordmark header, country & program pills, SPA navigation. |
| `RegionalPathways` | `data: { eyebrow, title, subtitle, cards: [{ id, region, description, countries: string[] }] }`, `surface` | 2x2 geographic footprint grid (Europe, Americas, Asia-Pacific, Middle East & Africa). |
| `RecognitionPathways` | `data: { eyebrow, title, subtitle, cards: [{ id, featured?, icon, title, description, tags: string[], ctaLabel, targetPage }] }`, `surface` | 3-column routes to academic distinction (`cap`, `ribbon`, `check`). |
| `PartnershipStandardsSplit` | `data: { eyebrow, title, paragraphs: string[], cards: [{ id, title, description }] }`, `surface` | Dark narrative card left + 2x2 light cards right (`INSTITUTIONAL PARTNERSHIPS`). |
| `CredibilityStandards` | `data: { eyebrow, title, subtitle, ctaLabel, cards: [{ id, title, description }] }` | Full-bleed `#050a18` section pairing left CTA & copy with 2x2 dark glass cards. |
| `Process` | `sectionId`, `eyebrow`, `title`, `subtitle`, `steps: [{ step, title, description }]`, `surface`, `connected`, `whiteCards?` | 4-column dark-badge numbered workflow (`whiteCards` keeps cards `#ffffff` on white sections). |
| `UpgradHighlights` | `data: { eyebrow, title, subtitle, cards: [{ id, icon, text }] }`, `surface` | Uses `data.cards` (NOT `items`). Registered `icon` keys: `live`, `cap`, `campus`, `trophy`, `modules`, `users`, `check`, `shield`, `rocket`, `book`, `ribbon`. |
| `UpgradAccreditation` | `data: { eyebrow, title, subtitle, cards: [{ id, title, description, badgeCode?, badgeIcon? }] }`, `surface` | Set `badgeIcon: 'ribbon'` for gold ribbon tile, or `badgeCode`: `'FR' \| 'QUALIOPI' \| 'ACBSP' \| 'IACBE' \| 'AIU' \| 'WASC' \| 'WES' \| 'AACSB' \| 'GGU'`. |
| `UpgradAudienceCarousel` | `data: { eyebrow, title, subtitle, cards: [...] }`, `surface`, `dark`, `cardVariant` | `cardVariant`: `'role'` (default), `'photo-top'` (`{ id, photo, title, description }`), `'mentor'` (`{ id, photo?, squarePhoto?, iconAvatar?, affiliations?: [{ label, tone }], name, role, institute?, bio, hideShowMore?, hideLinkedin? }`), `'case-study'` (`dark={true}`). `> 3` cards automatically enables `1–3 / N` carousel controls. |
| `UpgradLearningPath` | `data: { eyebrow, title, subtitle, steps: [{ num, title, description }] }`, `surface` | Uses `step.num` (NOT `step.step`). Automatically expands width via `.upgrad-path__row--five` when `steps.length === 5`. |
| `UpgradCurriculum` | `data: { eyebrow, title, subtitle, defaultClosed?, modules: [{ id, tag?, duration?, title, outcomes: string[], deliverable? }] }`, `surface` | Set `defaultClosed: true` to start all cards collapsed. `outcomes: []` safely renders only the `deliverable` pill when expanded. |
| `UpgradCertificate` | `data: { eyebrow, title, subtitle, certificate: { kicker, programName, partners, recipientPlaceholder, shortProgram, leftLogo?, rightLogo?, singlePaper?, paperVariant?, cornerRibbon?, watermark?, centerLogo?, centerSubLogo?, completionLine?, jointText?, datePlaceholder?, sealText?, signatories: [{ name, role }] } }`, `surface` | Supports dual-school 4-signature (`iiitb-iimu`), single-paper variants (`'waterloo'` / `'esgci'` / `'ggu'` / `'ssbm'`) with `cornerRibbon`, `watermark`, and `sealText` + 2 signatures. Must wrap card details inside `data.certificate`. |
| `DoctoralStepGrid` | `data: { eyebrow, title, subtitle, steps: [{ num, tone: 'blue', title, description }] }`, `surface`, `columns={3}`, `vertical={true}` | Standard "How to Apply" 3-card block. |
| `AcademicGuidanceBanner` | `white`, `eyebrow`, `title`, `subtitle`, `primaryLabel`, `showArrow`, `secondaryLabel` | Horizontal CTA strip (`Ready to take the next step?` / `Apply Now` + `Enquire Now`). `white={false}` gives `#f8fafc`; `white={true}` gives `#ffffff`. |
| `UpgradDeepDive` | `data: { eyebrow, title, items: [{ id, icon, title, description }] }`, `surface` | Uses `data.items`. Supported `icon` keys: `trend`, `users`, `rocket`, `briefcase`, `sparkles`. |
| `Faq` | `eyebrow`, `title`, `subtitle`, `items: [{ id, question, answer }]`, `surface` | Interactive accordion FAQ list. |
| `AiAdviserCta` | `eyebrow`, `title`, `subtitle`, `primaryLabel`, `secondaryLabel`, `whiteSecondary`, `bottomLinkLabel` | Dark `#040814` closing CTA before `<Footer />`. |

---

## 5. Live Progress Tracker

### Core & Programs Navigation (`src/data/navigation.js`)
| Item | `pageId` | Route (`PAGE_TO_PATH`) | Component | Status |
| --- | --- | --- | --- | --- |
| Home | `home` | `/` | `HomePage` | Done |
| About | `about` | `/about` | `AboutPage` | Done |
| Contact | `contact` | `/contact` | `ContactPage` | Done |
| Agentic AI & Automation Mastery | `agentic-ai` | `/programs/agentic-ai` | `AgenticAiPage` | Done |
| Cybersecurity & AI Mastery | `cybersecurity-ai` | `/programs/cybersecurity-ai` | `CybersecurityPage` | Done |
| AI for Business Leaders | `ai-business-leaders` | `/programs/ai-business-leaders` | `AiBusinessLeadersPage` | Done |
| Corporate Training | `corporate-training` | `/programs/corporate-training` | `CorporateTrainingPage` | Done |
| Investment Banking | `investment-banking` | `/programs/investment-banking` | `InvestmentBankingPage` | Done |

### Universities Dropdown (`src/data/navigation.js`)
| Category | Menu Item | `pageId` | Route | Component | Status |
| --- | --- | --- | --- | --- | --- |
| **Universities** | Partner Universities | `partner-universities` | `/universities` | `PartnerUniversitiesPage` | Done |
| **Universities** | Academic Recognition | `partner-universities` | `/universities` | `PartnerUniversitiesPage` | Done (shares unified `/universities` page) |
| **Universities** | Global Network | `partner-universities` | `/universities` | `PartnerUniversitiesPage` | Done (shares unified `/universities` page) |

### Doctoral Mega Menu (`src/data/doctoralMenuData.js`)

| Category | Menu Item | `pageId` | Route | Component | Status |
| --- | --- | --- | --- | --- | --- |
| **DBA** | Kennedy University DBA | `kennedy-dba` | `/doctoral/kennedy-dba` | `KennedyDbaPage` | Done |
| **DBA** | Dunster Business School DBA | `dunster-dba` | `/doctoral/dunster-dba` | `DunsterDbaPage` | Done |
| **DBA** | LSMT DBA | `lsmt-dba` | `/doctoral/lsmt-dba` | `LsmtDbaPage` | Done |
| **DBA** | EIMT DBA | `eimt-dba` | `/doctoral/eimt-dba` | `EimtDbaPage` | Done |
| **DBA** | Birchwood DBA | `birchwood-dba` | `/doctoral/birchwood-dba` | `BirchwoodDbaPage` | Done |
| **DBA** | Florida Coastal University DBA | `florida-coastal-dba` | `/doctoral/florida-coastal-dba` | `FloridaCoastalDbaPage` | Done |
| **DBA** | Sabal University DBA | `sabal-dba` | `/doctoral/sabal-dba` | `SabalDbaPage` | Done |
| **DCS & Ed.D.** | Florida Coastal University DCS | `dcs` | `/doctoral/dcs` | `DcsPage` | Done |
| **DCS & Ed.D.** | Florida Coastal University Ed.D. | `edd` | `/doctoral/edd` | `EddPage` | Done |
| **DCS & Ed.D.** | Sabal University Ed.D. | `sabal-edd` | `/doctoral/sabal-edd` | `SabalEddPage` | Done |
| **PhD** | Kennedy University PhD | `kennedy-phd` | `/doctoral/kennedy-phd` | `KennedyPhdPage` | Done |
| **PhD** | Dunster Business School PhD | `dunster-phd` | `/doctoral/dunster-phd` | `DunsterPhdPage` | Done |
| **Honorary Doctorate** | Kennedy University | `kennedy-honorary` | `/doctoral/kennedy-honorary` | `KennedyHonoraryPage` | Done |
| **Honorary Doctorate** | Dunster Business School | `dunster-honorary` | `/doctoral/dunster-honorary` | `DunsterHonoraryPage` | Done |
| **Honorary Doctorate** | London School of Business & Science | `lsbs-honorary` | `/doctoral/lsbs-honorary` | `LsbsHonoraryPage` | Paused |
| **Overview** | All DBA Programs | `all-dba` | `/doctoral/dba` | `AllDbaPage` | Done |
| **Overview** | All PhD Programs | `all-phd` | `/doctoral/phd` | `AllPhdPage` | Done |
| **Overview** | Honorary Recognition | `honorary-overview` | `/doctoral/honorary` | `HonoraryOverviewPage` | Done |
| **Overview** | Post Doctorate | `post-doctorate` | `/doctoral/post-doctorate` | `PostDoctoratePage` | Done |
| **upGrad: Leadership & AI** | IIIT-Bangalore & IIM Udaipur | `iiitb-iimu-cto` | `/programs/iiitb-iimu-cto` | `IiitbIimuCtoPage` | Done |
| **upGrad: Leadership & AI** | University of Waterloo | `waterloo-ai-cto` | `/programs/waterloo-ai-cto` | `WaterlooCtoPage` | Done |
| **upGrad: Leadership & AI** | ESGCI, Paris | `esgci-paris-dba` | `/programs/esgci-paris-dba` | `EsgciDbaPage` | Done |
| **upGrad: Leadership & AI** | Golden Gate University (GenAI) | `ggu-genai-dba` | `/programs/ggu-genai-dba` | `GguGenAiDbaPage` | Done |
| **upGrad: Doctorate (DBA)** | Swiss School of Business and Management (SSBM) | `ssbm-global-dba` | `/programs/ssbm-global-dba` | `SsbmDbaPage` | Done (Hero screenshot pending to verify exact Hero fee/deadline box if any) |
| **upGrad: Doctorate (DBA)** | Edgewood University | `edgewood-dba` | `/programs/edgewood-dba` | `EdgewoodDbaPage` | Done |
| **upGrad: Doctorate (DBA)** | Golden Gate University (San Francisco) | `ggu-sf-dba` | `/programs/ggu-sf-dba` | `GguSfDbaPage` | Done |
| **upGrad: Doctorate (DBA)** | Rushford Business School, Switzerland | `rushford-dba` | `/programs/rushford-dba` | `RushfordDbaPage` | Done |
| **upGrad: Doctorate (DBA)** | All AcdyOn x upGrad Programmes | `all-upgrad` | `/programs/all-upgrad` | `AllUpgradPage` | Done |

---

---

## 5B. Temporary Paused Pages & Quick Restore Guide

> **How to Pause or Restore Pages (For Future AI Agents / Developers):**
> When the user tags `@PROJECT_FLOW.md` and asks to **pause/hide** pages for a few days OR **restore/unpause** previously paused pages back to their exact original positions:
> 1. **DO NOT delete page files, components, routes in `App.jsx`/`RouterContext.jsx`, or menu items in `navigation.js`/`doctoralMenuData.js`/`footerData.js`.**
> 2. Open `src/data/pausedPages.js` and add or remove the `pageId` keys inside `PAUSED_PAGES = [...]`.
> 3. `PAUSED_PAGES` automatically hides paused pages from:
>    - `RouterContext.jsx` (blocks direct URL access by redirecting cleanly to `'home'`)
>    - `Navbar.jsx`, `NavDropdown.jsx`, `SplitMegaMenu.jsx` (desktop dropdowns & mobile drawer)
>    - `Footer.jsx` (`FOOTER_EXPLORE_LINKS` & `FOOTER_DIRECTORY_GROUPS`)
>    - `DoctoralDirectory.jsx`, `UniversityPartnersCarousel.jsx`, `UpgradProgramGrid.jsx`, `HonoraryInstitutions.jsx`, `Programs.jsx`, `FindYourPath.jsx`
> 4. To restore all pages after 3–4 days: set `PAUSED_PAGES = []` (or remove only the requested IDs) and update the table below + run `npm run lint` and `npm run build`.

### Currently Paused Pages Registry

> **Restore Command:** When user asks to restore these pages, clear `PAUSED_PAGES = []` inside [pausedPages.js](file:///c:/Users/Admin/Desktop/ady/institute/src/data/pausedPages.js), mark rows below as `Active`, and run `npm run lint` + `npm run build`.

| Page Name | `pageId` | Original Route | Category / Original Locations | Paused Date | Status |
| --- | --- | --- | --- | --- | --- |
| LSBS Honorary Doctorate | `lsbs-honorary` | `/doctoral/lsbs-honorary` | Doctoral → Honorary Doctorate, Honorary Institutions, Partner Universities, Footer Honorary, Home Marquee/Network | 2026-12-29 | Paused |
| LSMT DBA | `lsmt-dba` | `/doctoral/lsmt-dba` | Doctoral → DBA, All DBA, Partner Universities, Footer DBA, Home Hero/Marquee/Network | 2026-12-16 | Paused |
| EIMT DBA | `eimt-dba` | `/doctoral/eimt-dba` | Doctoral → DBA, All DBA, Partner Universities, Footer DBA, Home Hero/Marquee/Network | 2026-12-16 | Paused |
| Birchwood DBA | `birchwood-dba` | `/doctoral/birchwood-dba` | Doctoral → DBA, All DBA, Partner Universities, Footer DBA, Home Hero/Marquee/Network | 2026-12-16 | Paused |
| Florida Coastal University DBA | `florida-coastal-dba` | `/doctoral/florida-coastal-dba` | Doctoral → DBA, Partner Universities, Footer DBA | 2026-12-16 | Paused |
| Florida Coastal University DCS | `dcs` | `/doctoral/dcs` | Doctoral → DCS & Ed.D., Footer PhD/DCS/Ed.D. | 2026-12-16 | Paused |
| Florida Coastal University Ed.D. | `edd` | `/doctoral/edd` | Doctoral → DCS & Ed.D., Footer PhD/DCS/Ed.D. | 2026-12-16 | Paused |
| Sabal University DBA | `sabal-dba` | `/doctoral/sabal-dba` | Doctoral → DBA, Partner Universities, Footer DBA | 2026-12-16 | Paused |
| Sabal University Ed.D. | `sabal-edd` | `/doctoral/sabal-edd` | Doctoral → DCS & Ed.D., Footer PhD/DCS/Ed.D. | 2026-12-16 | Paused |
| IIIT-Bangalore & IIM Udaipur | `iiitb-iimu-cto` | `/programs/iiitb-iimu-cto` | Doctoral → upGrad: Leadership & AI, Partner Universities, All upGrad, Footer upGrad | 2026-12-16 | Paused |
| University of Waterloo | `waterloo-ai-cto` | `/programs/waterloo-ai-cto` | Doctoral → upGrad: Leadership & AI, Partner Universities, All upGrad, Footer upGrad | 2026-12-16 | Paused |
| ESGCI, Paris | `esgci-paris-dba` | `/programs/esgci-paris-dba` | Doctoral → upGrad: Leadership & AI, Partner Universities, All upGrad, Footer upGrad | 2026-12-16 | Paused |
| Golden Gate University (GenAI) | `ggu-genai-dba` | `/programs/ggu-genai-dba` | Doctoral → upGrad: Leadership & AI, All upGrad, Footer upGrad | 2026-12-16 | Paused |
| SSBM Geneva Global DBA | `ssbm-global-dba` | `/programs/ssbm-global-dba` | Doctoral → upGrad: Doctorate (DBA), Partner Universities, All upGrad, Footer upGrad | 2026-12-16 | Paused |
| Edgewood University DBA | `edgewood-dba` | `/programs/edgewood-dba` | Doctoral → upGrad: Doctorate (DBA), Partner Universities, All upGrad, Footer upGrad | 2026-12-16 | Paused |
| Golden Gate University (SF) DBA | `ggu-sf-dba` | `/programs/ggu-sf-dba` | Doctoral → upGrad: Doctorate (DBA), Partner Universities, All upGrad, Footer upGrad | 2026-12-16 | Paused |
| Rushford Business School DBA | `rushford-dba` | `/programs/rushford-dba` | Doctoral → upGrad: Doctorate (DBA), Partner Universities, All upGrad, Footer upGrad | 2026-12-16 | Paused |
| All upGrad Programmes | `all-upgrad` | `/programs/all-upgrad` | Doctoral → upGrad: Doctorate (DBA), Footer Explore & upGrad Directory | 2026-12-16 | Paused |

---

## 6. Verification Checklist (Run Before Every Response)

```powershell
Set-Location "c:\Users\Admin\Desktop\ady\institute"
npm run lint
npm run build
```
Plus verify the active page renders cleanly in Node SSR via Vite `ssrLoadModule` + `renderToString` (stubbing `globalThis.window` because `RouterContext.jsx` reads `window.location.pathname` on initial state).

---

## 7. Recent Changelog

- **Paused 17 Doctoral & upGrad Pages Temporarily (`src/data/pausedPages.js`):** Temporarily paused `lsmt-dba`, `eimt-dba`, `birchwood-dba`, `florida-coastal-dba`, `dcs`, `edd`, `sabal-dba`, `sabal-edd`, and all 9 `upGrad` pages (`iiitb-iimu-cto`, `waterloo-ai-cto`, `esgci-paris-dba`, `ggu-genai-dba`, `ssbm-global-dba`, `edgewood-dba`, `ggu-sf-dba`, `rushford-dba`, `all-upgrad`), hiding them from Navigation, Footer, Partner Universities, Directories, direct URLs, and Home tickers/networks (`Hero.jsx`, `AcademicNetwork.jsx`, `UniversityNetwork.jsx`) while keeping all page code preserved for 1-step restore.

- **Temporary Paused Pages System (`src/data/pausedPages.js`) + `PROJECT_FLOW.md` Restore Guide:** Added centralized `PAUSED_PAGES` registry and `isPagePaused` / `filterActiveItems` wired into `RouterContext.jsx`, `Navbar.jsx`, `NavDropdown.jsx`, `SplitMegaMenu.jsx`, `Footer.jsx`, `DoctoralDirectory.jsx`, `UniversityPartnersCarousel.jsx`, `UpgradProgramGrid.jsx`, `HonoraryInstitutions.jsx`, `Programs.jsx`, and `FindYourPath.jsx` so any page can be temporarily hidden and later restored in one edit without losing original structure or links.
- **Founder Update (`Sachin Yadav` on `/about` + AI Certificates):** Removed old portrait image (`founder.jpg`) and `SY` monogram, redesigned [FounderLetter.jsx](file:///c:/Users/Admin/Desktop/ady/institute/src/sections/FounderLetter/FounderLetter.jsx) with a Midnight Navy + Golden Amber executive signature card prominently featuring `Sachin Yadav`, and updated signatory to `SACHIN YADAV` in [AiCertificate.jsx](file:///c:/Users/Admin/Desktop/ady/institute/src/sections/AiCertificate/AiCertificate.jsx).
- **Contact, Offices & Brand Details Cleanup:** Removed UK office/address/entities (`HazelBridge Education Ltd`), removed `+1 213 534 7859` phone number, updated India entity from `REBB Ventures Private Limited` to `HazelBridge Education Private Limited` with address `G02, C-125, Sector 63, Noida`, updated all site emails to `Admissions@hazelbridgeedu.com`, and synced US/social links (`+91 8502065088`, Austin TX `5911 Balcones Drive, Suite 100, Austin, Texas, 78731`, LinkedIn/Facebook/Instagram).
- **Footer Dropdown Directory, Clean URLs (Zero `#`), React Icons, Real University Logos & Certificates:** Added clickable 5-column `FOOTER_DIRECTORY_GROUPS` in Footer, updated `RouterContext.jsx` + nav/CTAs to keep URLs clean without `#`, switched all 52 UI & social icons in `Icons.jsx` to solid `react-icons` (`fa6`, `hi2`, `io5`), added 14 real university logos (`public/logo/*` via `universityLogos.js` + `UniversityLogoImg.jsx`), and added real certificate showcase cards (`UpgradCertificate` & `DoctoralCredentials`) across all 8 upGrad pages, 5 Core DBA pages, 2 PhD pages, All PhD showcase, and Kennedy Honorary page.
- **HazelBridge Logo Brand Palette Alignment (Midnight Navy + Golden Amber + Warm Cream):** Aligned the site-wide theme palette with the official HazelBridge Education logo (`Deep Midnight Navy` `#061b3a` / `#062147`, `Golden Amber` `#e59208` / `#c47600` / `#f59e0b`, `Champagne Gold` `#fcd378`, preserving harmonizing `Warm Cream` `#fff4de`, soft stone `#f7f6f3`, and white surfaces) across [variables.css](file:///c:/Users/Admin/Desktop/ady/institute/src/styles/variables.css), [global.css](file:///c:/Users/Admin/Desktop/ady/institute/src/styles/global.css), [Navbar.css](file:///c:/Users/Admin/Desktop/ady/institute/src/components/Navbar/Navbar.css), [CoralRibbonDecor.css](file:///c:/Users/Admin/Desktop/ady/institute/src/components/CoralRibbonDecor/CoralRibbonDecor.css), [Hero.css](file:///c:/Users/Admin/Desktop/ady/institute/src/sections/Hero/Hero.css), [investmentBankingData.js](file:///c:/Users/Admin/Desktop/ady/institute/src/data/investmentBankingData.js), and all component/section stylesheets.
- **Investment Banking Page (`/programs/investment-banking`):** Created [investmentBankingData.js](file:///c:/Users/Admin/Desktop/ady/institute/src/data/investmentBankingData.js), [InvestmentBanking.jsx](file:///c:/Users/Admin/Desktop/ady/institute/src/sections/InvestmentBanking/InvestmentBanking.jsx), [InvestmentBanking.css](file:///c:/Users/Admin/Desktop/ady/institute/src/sections/InvestmentBanking/InvestmentBanking.css), and full [InvestmentBankingPage.jsx](file:///c:/Users/Admin/Desktop/ady/institute/src/pages/InvestmentBankingPage.jsx) featuring `PageHero` (`Duration: 16 Weeks | Mode: Live Online (Weekday & Weekend)`), 19 offerings + sticky `Course Features` sidebar (`+91 92177 57282`), 4-col staircase `What Sets GradeLearner Apart?`, `Languages and Tools Covered`, `Testimonials`, 14-item FAQ (`Got Questions? We’ve Got Answers`), and `Still Have Questions?` + `Contact Us` inquiry form.
- **Legal Pages — Cookie Policy (`/cookie-policy`, All 4 Legal Pages Complete!):** Added `COOKIE_POLICY_DATA` to [legalData.js](file:///c:/Users/Admin/Desktop/ady/institute/src/data/legalData.js) and created [CookiePolicyPage.jsx](file:///c:/Users/Admin/Desktop/ady/institute/src/pages/CookiePolicyPage.jsx) (Sections `1–7`), completing all 4 footer legal routes (`/privacy-policy`, `/terms-and-conditions`, `/refund-policy`, `/cookie-policy`).
- **Legal Pages — Refund Policy (`/refund-policy`):** Added `REFUND_POLICY_DATA` to [legalData.js](file:///c:/Users/Admin/Desktop/ady/institute/src/data/legalData.js) and created [RefundPolicyPage.jsx](file:///c:/Users/Admin/Desktop/ady/institute/src/pages/RefundPolicyPage.jsx) (Sections `1–13`, 48-hour cooling-off highlight, `support@acdyon.com` closing callout), wired across `RouterContext`, `App.jsx`, and `Footer`.
- **Legal Pages — Terms & Conditions (`/terms-and-conditions`):** Added `TERMS_CONDITIONS_DATA` to [legalData.js](file:///c:/Users/Admin/Desktop/ady/institute/src/data/legalData.js) and created [TermsConditionsPage.jsx](file:///c:/Users/Admin/Desktop/ady/institute/src/pages/TermsConditionsPage.jsx) (Sections `1–13`, closing enquiries callout), wired across `RouterContext`, `App.jsx`, `Footer`, and `ContactSection`.
- **Legal Pages — Privacy Policy (`/privacy-policy`):** Created [legalData.js](file:///c:/Users/Admin/Desktop/ady/institute/src/data/legalData.js), [LegalDocument.jsx](file:///c:/Users/Admin/Desktop/ady/institute/src/sections/LegalDocument/LegalDocument.jsx), [LegalDocument.css](file:///c:/Users/Admin/Desktop/ady/institute/src/sections/LegalDocument/LegalDocument.css), and [PrivacyPolicyPage.jsx](file:///c:/Users/Admin/Desktop/ady/institute/src/pages/PrivacyPolicyPage.jsx) featuring Deep Espresso `PageHero` (`Last updated: May 2026`), Warm Cream architectural grid layout, sticky Dark Espresso chapter index sidebar (`1–18`, UK GDPR & PECR Sections `13–18`), and bottom enquiries callout, wired via `RouterContext`, `App.jsx`, `Footer`, and `ContactSection`.
- **Eduvera Architectural Redesign Across All Navbar Subpages:** Upgraded all subpage Heroes (`PageHero`, `UpgradHero`, `DoctoralHero`, `DoctoralHonoraryHero`, `AiHero` with Deep Espresso `#240b0b`, Coral `#f95738`, vertical grid hairlines, and `padding-top: 8.5rem` matching the frosted glass Navbar), About & Contact (`EditorialSplit`, `Purpose` stepped contrast cards, `OurStory` sticky Espresso card, `WhatMakesUsDifferent` 4-col staircase grid, `AboutMetrics` Coral band, `GlobalReach` staircase cards, `ExecutivePhilosophy` Coral sticky card, `FounderLetter` arch portrait, `ContactSection` Espresso+Coral form), Universities & Directories (`UniversityPartnersCarousel`, `RegionalPathways`, `RecognitionPathways`, `PartnershipStandardsSplit`, `CredibilityStandards`, `DoctoralDirectory`), Executive AI (`AiOpportunity`, `AiAudience`, `AiJourney`, `AiToolsStack`, `AiMentorship`, `AiCareerOutcomes`, `AiSalary`, `AiCredentials`, `AiCertificate`, `AiUpgradePaths`, `AiAdviserCta`, `AcademicGuidanceBanner`), upGrad DBA/CTO (`UpgradProgramGrid`, `UpgradHighlights`, `UpgradAccreditation`, `UpgradAudienceCarousel`, `UpgradLearningPath`, `UpgradCurriculum`, `UpgradDeepDive`, `UpgradBatchProfile`, `UpgradCertificate`), and 40 Doctoral/PhD/Ed.D/Postdoc/Honorary section stylesheets with zero content edits.
- **Continuous Coral W-to-Swoosh Stroke Animation Across All Sections & Pages:** Added [CoralRibbonDecor.jsx](file:///c:/Users/Admin/Desktop/ady/institute/src/components/CoralRibbonDecor/CoralRibbonDecor.jsx) (`hb-ribbon-loop` 4.2s SVG `stroke-dashoffset` draw-and-retract animation matching user video `Screen Recording 2026-12-03 122436.mp4` frames `00:00–00:06`), wired into `Footer`, `Programs`, `AcademicNetwork`, `Hero`, `PageHero`, `UpgradHero`, `DoctoralHero`, `DoctoralHonoraryHero`, `AiHero`, and every section component across all routes (`global.css` `main section` stacking/clip rules) with zero content modifications.
- **Eduvera-Inspired Architectural Layout Redesign + Coral/Cream Theme + Scroll Animations:** Redesigned Home sections structurally to match the Eduvera Framer video layout (`00:00–00:32`) with zero content changes: full-bleed atmospheric `Hero` (`00:00–00:02`), `AcademicNetwork` coral 4-petal + 4 stepped stat cards + oversized horizontal display marquee (`00:03–00:06`), `Programs` sticky photo wave + right interactive accordion (`00:07–00:09`), `TransformationJourney` Warm Cream vertical grid + floating tilted sticker pills (`00:10–00:16`), `Advantage` white/cream bento, `FeaturedProgram` 3-column arch showcase (`00:24–00:25`), `SuccessStories` coral accent backdrop + role pills, and `Footer` oversized `HazelBridge` wordmark top band + coral squiggle (`00:29–00:32`), powered globally by `useScrollMotion.js`.
- **Rebranded Website to HazelBridge EDUCATION:** Replaced `BrandMarkIcon` and site-wide `AcdyOn` / `ACDYON` brand copy with `/HazelBridge%20Education%20Logo.png` (favicon, light frosted Navbar lockup, dark Footer white pill card, dark `AiCertificate` badge) and `HazelBridge Education` across `index.html`, `Navbar`, `Footer`, `AiCertificate`, pages, and all `src/data/*.js` copy.
- **Universities Dropdown (3/3 Unified Single URL Complete!):** Unified `Partner Universities`, `Academic Recognition`, and `Global Network` onto a single canonical `/universities` route (`PartnerUniversitiesPage.jsx`, `partnerUniversitiesData.js`) matching screenshots verbatim (`UNIVERSITIES` Hero, 15-card `UniversityPartnersCarousel` + disclaimer footnote, `RegionalPathways`, `RecognitionPathways`, `PartnershipStandardsSplit`, `Process`, `CredibilityStandards`, 5-item `Faq`, and `NextStepCta`), wired across `RouterContext.jsx`, `App.jsx`, `navigation.js`, `NavDropdown.jsx`, and `Navbar.jsx`.

- **upGrad: Leadership & AI (4/4 Done):** Completed `IiitbIimuCtoPage`, `WaterlooCtoPage`, `EsgciDbaPage`, and `GguGenAiDbaPage`, including `UpgradAccreditation`, `photo-top` audience cards, `iconAvatar`, `affiliations` badges, 5-step `UpgradLearningPath`, and single-institute certificate styles.
- **upGrad: Doctorate (DBA) (5/5 Complete!):** Built `AllUpgradPage` (`/programs/all-upgrad`, `allUpgradData.js`, `UpgradProgramGrid`) featuring the `Doctorate & Executive Programmes` Hero (`Book Consultation ->`, `View All Doctoral Programs ->`) and the 8-card `Choose Your Programme` directory linking to all 8 AcdyOn x upGrad pages (`iiitb-iimu-cto`, `ssbm-global-dba`, `edgewood-dba`, `esgci-paris-dba`, `ggu-sf-dba`, `rushford-dba`, `waterloo-ai-cto`, `ggu-genai-dba`) wired across `RouterContext.jsx`, `App.jsx`, and `doctoralMenuData.js`.
- **upGrad: Doctorate (DBA) (4/5 Done):** Completed `RushfordDbaPage` (`/programs/rushford-dba`, `rushfordDbaData.js`, `.upgrad-cert__paper--rushford`) with exact Hero (`INR 4,50,000` / `INR 6,50,000`, `INR 25,000` reserve, `36 Months`, `Download Syllabus`), 7 Highlights, 6 Accreditations (`AACSB`, `EDUQUA`, `ACBSP`, `IACBE`, `5 Star QS Rating`, `UN PRME`), 3 Photo-Top Audience cards, 4-Step Learning Path (`Management Track`..`Dissertation Phase`), 4 Track Curriculum (`defaultClosed: true`), Rushford Certificate (`RUSHFORD` seal), all 6 exact Mentors (`Dr. Michael Epping`..`Dr. Kanika Gupta`), all 7 exact Alumni Voices (`Sameer Gaikwad`..`Vivekanandhan K`), Guidance Strip (`Download Brochure`), How to Apply (`INR 25,000`), Deep Dive (`Why a Doctor of Business Administration Degree from Rushford Business School Matters in 2026` with `INR 57L`–`INR 27.3L`), and all 10 FAQs wired across `RouterContext.jsx`, `App.jsx`, and `doctoralMenuData.js`. Next page: All AcdyOn x upGrad Programmes.
- **upGrad: Doctorate (DBA) (3/5 Done):** Completed `GguSfDbaPage` (`/programs/ggu-sf-dba`, `gguSfDbaData.js`) with exact Hero (`INR 10,65,000` / `INR 12,15,000`, `INR 50,000` reserve, `27 Months`, `Download Syllabus`), 7 Highlights, 4 Ribbon Accreditations (`AIU`, `WASC`, `WES Accreditation`, `AACSB`), 3 Photo-Top Audience cards, 15 Curriculum modules (`DBA 800–DBA 822` + concentration tracks, `defaultClosed: true`), GGU Certificate (`Griffin G. Gate`), all 7 exact Mentors, 9 exact Alumni Voices (`7–9 / 9`: `Kanon Clifford`, `Kevyn Eng`, `Thanh Tam Dang`), Guidance Strip (`Download Brochure`), How to Apply (`55%+ marks`), Deep Dive (`Why a Doctorate of Business Administration from Golden Gate University Matters in 2026`), 11 FAQs, and `Download Syllabus` CTA wired across `RouterContext.jsx`, `App.jsx`, and `doctoralMenuData.js`. Next page: Rushford Business School, Switzerland.
- **upGrad: Doctorate (DBA) (2/5 Done):** Completed `EdgewoodDbaPage` (`/programs/edgewood-dba`, `edgewoodDbaData.js`, `.upgrad-cert__paper--edgewood`) with exact Hero (`INR 9,50,000`, `24 Months`, `Download Syllabus`), 7 Highlights, 2 Ribbon Accreditations (`Higher Learning Commission (HLC)`, `WES Accreditation`), 3 Photo-Top Audience cards, 4-Step Learning Path, all 12 `BUS 801–DBUS 933` Curriculum modules, Edgewood Certificate (`Logan Mathew Smith`), 4 `squarePhoto` Mentors (`1–3 / 4`), Guidance Strip (`Download Brochure`), How to Apply, Deep Dive (`Why Choose a Doctorate of Business Administration from Edgewood University`), 11 FAQs, and closing `Download Syllabus` CTA wired across `RouterContext.jsx`, `App.jsx`, and `doctoralMenuData.js`. Next page: Golden Gate University (San Francisco).
- **upGrad: Doctorate (DBA) (1/5 Done):** Built `SsbmDbaPage` (`/programs/ssbm-global-dba`, `ssbmDbaData.js`) with 7 Highlights, 6 Ribbon Accreditations, 3 Audience cards, 4 Curriculum modules (`Deliverable · Concept Paper`), SSBM Certificate (`John Wayne` / `EDUQUA`), 15 Mentors carousel, Guidance strip, How to Apply (`INR 25,000`), Deep Dive, and 10 FAQs. Fixed Edgewood menu subtitle match (`Doctorate of Business Administration — accelerated 24-month DBA.`).
- **Created `PROJECT_FLOW.md`:** Documented the 3-file routing contract, reusable section prop shapes, live route table, and update rules for any future agent.
