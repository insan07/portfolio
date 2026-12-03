# Reverse engineering notes

Historical reference analysis: the application was subsequently personalized for Mohamed Insan using his supplied CV. The source maps and REA evidence below retain the original reference for provenance; the original layout equality measurements do not apply to the personalized page.

Target: https://victoriadarosa.com/

Inspected: December 2, 2026.

Requested analysis tool: https://github.com/morluto/rea

## Observed implementation

- The public HTML loads `static/js/main.c6aa6882.js` and `static/css/main.f981064e.css`.
- Both bundles reference public `.map` companions. Their `sourcesContent` entries expose five first-party JavaScript modules and `App.scss`.
- The recovered application uses React, React Bootstrap, Bootstrap 5.3.8, and React Router. Its routes are `/` and a catch-all 404 page.
- The introduction contains a circular portrait, inline SVG social icons, a resume link and a `#projects` anchor.
- Six project cards are arranged in two Bootstrap CardGroups. At widths below 576px they stack; the hero uses viewport height from 992px upward.
- Main colors: `#00171f`, `#007ea7`, `#53acd9`, `#fafafa`. Fonts: Poppins 400/700 and Space Mono 400.
- There is no application backend evidenced by these recovered page components. Databases and APIs named in card descriptions describe the showcased projects.

## Recovered first-party source

| Published source-map path | Local editable file |
| --- | --- |
| `components/InfoCard.js` | `src/components/InfoCard.jsx` |
| `pages/Main.js` | `src/pages/Main.jsx` |
| `pages/PageNotFound.js` | `src/pages/PageNotFound.jsx` |
| `App.js` | `src/App.jsx` |
| `index.js` | `src/index.jsx` |
| `App.scss` | `src/App.scss` |

These are source-map recoveries, not access to the original private repository. The original package lockfile, deployment configuration and repository history were not available. The local application uses Vite as its build system and has its own lockfile.

## REA

REA 7.0.0 needs a newer runtime than the installed Node 24.15.0. It was run through npm with temporary Node 24.22.1, without changing the system runtime or registering a global MCP connection.

```powershell
npx --yes --package=node@24.22.1 --package=rea-agents@7.0.0 rea analyze-javascript-application F:/projects/Portfolio/reference --source-path main.c6aa6882.js --semantic-analysis structure-only --detail summary --evidence_output F:/projects/Portfolio/reference/rea-evidence.json --json
```

The evidence destination must be absent when rerunning REA; choose a new filename. `rea-evidence.json` stores REA's canonical evidence and `rea-summary.json` stores its compact output. This static structural analysis does not execute the downloaded bundle and does not establish runtime equivalence. The browser checks below validate the reconstruction separately.

REA completed successfully: 263,982 JavaScript bytes parsed, 83,163 AST nodes visited, 14 modules identified, 240 findings, and zero parse failures. Application coverage is explicitly partial: only the selected main bundle was analyzed, with five inventoried files outside the selected analysis scope; full semantic analysis was not requested. The canonical parent evidence ID is `ev_d1c8e377d96146b2acd5e3f4aa5c5b1e52d087a020febca0bc7752061101a50e`.

## Validation

- `npm run build` completed successfully.
- Desktop comparison at 1440 × 900: all 36 selected element records matched exactly between the live reference and local reconstruction. Each record includes document position, size, font family, font size, text color and background color. Elements include the hero, portrait, name, social links, projects container, every card, title, body and button. This is measured layout equality, not a full screenshot pixel comparison.
- All seven images loaded; local fonts loaded; no browser console errors or warnings were observed during the initial page check.
- Mobile check at 390 × 844: six stacked cards, all 310.67 CSS pixels wide, with no horizontal page overflow. A matching mobile measurement of the live reference was not completed.
- Clicking `past projects` updated the local URL to `/#projects`.
- `/missing-page` rendered the recovered `404 / Page Not Found` page.
- The local resume endpoint returned HTTP 200 with `application/pdf`.
- External destinations were recovered from the original source; no email was sent and external profile/project destinations were not tested for availability.

## Original artifact SHA-256

| File | SHA-256 |
| --- | --- |
| `index.html` | `d35ac94179b61151fe11edf413129debe356bad50d4829c2a972fa310971a94a` |
| `main.c6aa6882.js` | `cd6d5fc7538c0f76531f54f50b72bd01f1ba891ba13cdf21900f41df73698e33` |
| `main.c6aa6882.js.map` | `e28e5700e418b5e4c2607d34f67abdf282d868fd525a528d7f44904daf835892` |
| `main.f981064e.css` | `fadac21ad16c8e518e60e5a58459085893e043b343e7a289fa9d6777b20aec9c` |
| `main.f981064e.css.map` | `9d91ab0f8e7d70000c9abe95063e08b22a3830c1f37d7094cda23cd1b4f2b128` |
