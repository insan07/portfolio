# Mohamed Insan's portfolio

A personal portfolio populated from Mohamed Insan's supplied CV. It retains the navy and teal palette, Poppins and Space Mono fonts, circular portrait area, and dark project cards reconstructed from [victoriadarosa.com](https://victoriadarosa.com/).

The page includes four projects, education, teaching experience, leadership and volunteering, technical skills, contact links, and a download of the supplied CV. The circular profile photo uses Mohamed's supplied portrait. Project covers are typographic treatments, not screenshots of the applications.

## Run

Live portfolio: https://mohamed-insan-portfolio.leapingcliff64.chatgpt.site

See `DEPLOYMENT.md` for the custom domain's DNS records and hosting details.

```powershell
npm ci
npm run dev
```

Open the Local URL printed by Vite. For a production build:

```powershell
npm run build
npm run preview
```

The production output is in `dist/`. Hosting must route unknown page paths to `index.html` for the React 404 route to render.

## Edit

| File | Purpose |
| --- | --- |
| `src/data/profile.js` | Name, introduction, contacts, project descriptions, repositories and skills |
| `src/pages/Main.jsx` | Page layout, education, experience and community roles |
| `src/components/InfoCard.jsx` | Reusable project card |
| `src/App.scss` | Original colors, typography, spacing and breakpoints |
| `src/pages/PageNotFound.jsx` | Original 404 page |
| `src/assets/images/mohamed-insan-profile.png` | Mohamed's profile portrait; other images in this folder are unused reference assets |
| `src/assets/fonts/` | Local Poppins and Space Mono font files |
| `public/Mohamed_Insan_CV.pdf` | Mohamed Insan's supplied CV, linked from Resume |
| `reference/` | Downloaded public artifacts and REA evidence |

The displayed identity, project content, contacts and resume belong to Mohamed Insan. The reference artifacts are retained separately for provenance; original source and assets retain their original ownership.

## Recovery

`npm run recover` re-extracts the original reference's five application modules and SCSS into `reference/recovered-source/`. It leaves the personalized application in `src/` untouched. The recovery script applies these adaptations:

- Use JSX file extensions with Vite.
- Correct SVG `class` attributes to React's `className`.
- Resolve Bootstrap through the installed package.
- Load fonts from local files.
- Omit the reference owner's Google Analytics and Vercel telemetry.

See `reference/ANALYSIS.md` for the original reverse engineering evidence. Its layout equality checks describe the initial reference reconstruction, before personalization. The current page uses a two-column project grid for Mohamed's four projects, stacking to one column on smaller screens.

## Personalization checks

- Production build succeeds.
- Browser checks at 1440px, 390px and 320px: four project cards and no horizontal overflow.
- The page contains Mohamed's details and no reference owner's content.
- The projects anchor scrolls to the Projects section; project URLs match the CV's embedded links.
- The Resume endpoint returns a PDF identical to the supplied CV.
- Running source recovery preserves the personalized application.
