# ORBIT — Mohamed Yasser · Personal Website

A single-page personal portfolio built to the **ORBIT — Cinematic Futuristic Transformation**
specification: a deep-space observatory where the hero is the focal body and each section is a
distinct orbital zone. No frameworks, no build step — plain HTML, CSS and vanilla JS.

Content is taken from the GitHub profile README and the project brief.

> **Full transformation + performance report:** [`ORBIT-CINEMATIC-REPORT.md`](ORBIT-CINEMATIC-REPORT.md)
> Previous rounds: [`ORBIT-ENHANCEMENT-REPORT.md`](ORBIT-ENHANCEMENT-REPORT.md) · [`REFACTOR-REPORT.md`](REFACTOR-REPORT.md)

---

## Run it locally

The current visual redesign and its verification results are documented in
[`ORBIT-REDESIGN-REPORT.md`](ORBIT-REDESIGN-REPORT.md). Earlier reports describe
previous revisions; their performance measurements do not apply to this redesign.

```bash
# any static server works
python -m http.server 8000
# then open http://127.0.0.1:8000
```

Opening `index.html` directly from disk also works (the only difference is that browsers
block some `fetch`-based features on `file://`, which this site does not use).

---

## Project structure

```
Mohamed_Yasser/
├── index.html                   ← all content lives here (1,224 lines)
├── assets/
│   ├── css/
│   │   ├── style.css            ← design tokens + all styling (2,209 lines)
│   │   └── fonts.css            ← @font-face for the self-hosted variable fonts
│   ├── fonts/
│   │   ├── manrope-latin-var.woff2        ← display face  (weights 500–800)
│   │   ├── inter-latin-var.woff2          ← body face    (weights 400–600)
│   │   └── jetbrains-mono-latin-var.woff2 ← data face    (weights 400–500)
│   ├── js/main.js               ← nav, menu, reveal, counter, rotator, starfield, parallax
│   └── img/
│       ├── portrait.jpg         ← your hero portrait (900×1125, 4:5)
│       ├── portrait.webp        ← what the page actually loads (44 KB vs 104 KB)
│       ├── logo-mark.png        ← monogram on transparent (nav + footer) — source artwork
│       ├── logo-mark-small.webp ← what the page actually loads (132×81)
│       ├── logo-mark-small.png  ← PNG fallback for the logo
│       ├── logo-full.png        ← full lockup (mark + wordmark + tagline)
│       ├── favicon.png          ← browser tab icon — source artwork
│       ├── favicon-64.png       ← what the page actually loads
│       ├── apple-touch-icon.png ← source artwork
│       ├── apple-touch-icon-180.png
│       ├── og-cover.jpg         ← social preview (1200×630)
│       ├── stars.svg            ← star layer of the background (retained artwork)
│       ├── constellation.svg    ← constellation layer of the background
│       ├── project-citypulse.svg ← civic reporting system concept
│       ├── project-studentapi.svg ← layered API architecture concept
│       ├── project-dvld.svg     ← desktop domain model concept
│       └── icons/               ← 33 local technology marks used by #skills + #stack
│           ├── SOURCES.md       ← source URL and licence for each mark
│           ├── csharp.svg · dotnet.svg · aspnetcore.svg · adonet.svg · efcore.svg
│           ├── nodejs.svg · express.svg · react.svg · angular.svg
│           ├── html5.svg · css3.svg · javascript.svg · typescript.svg
│           ├── bootstrap.svg · tailwindcss.svg · openapi.svg · jwt.svg
│           ├── sqlserver.svg · postgresql.svg · mongodb.svg · sqlite.svg · redis.svg
│           ├── git.svg · github.svg · github-actions.svg
│           ├── docker.svg · kubernetes.svg · linux.svg · powershell.svg
│           └── visualstudio.svg · vscode.svg · postman.svg · nunit.png
└── README.md
```

### Fonts are self-hosted

The three families are the same ones the site always used — **Manrope** (display), **Inter**
(body) and **JetBrains Mono** (data) — but they are served from `assets/fonts/` instead of a
render-blocking third-party stylesheet. All three are *variable* fonts, so one latin file covers
every weight in use (nine static instances became three files, 102 KB total).

`font-display: swap` is set, and the `unicode-range` is byte-identical to the subset Google served,
so glyph coverage and fallback behaviour are unchanged.

Only **Manrope** is preloaded — it paints the hero headline on the first frame. **Inter** and
**JetBrains Mono** are deliberately not preloaded: raising them above the hero portrait delays
the largest paint. Preloading is limited to the one face that is on the critical path.

### Image derivatives

`logo-mark-small.*`, `favicon-64.png` and `apple-touch-icon-180.png` are static derivatives of the
originals. The originals are kept untouched as sources and fallbacks. **If you replace the source
artwork, regenerate the derivatives** — each reference in `index.html` carries an `✏️ EDIT` note.

---

## Your live details (already filled in)

| What | Value |
|---|---|
| GitHub | https://github.com/Eng-Mohamed-Yaser |
| LinkedIn | https://www.linkedin.com/in/mohamed-yasser-1160b7308 |
| Email | eng.mo7amed.yaser@gmail.com |
| Role | Software Engineer &amp; Full-Stack Developer · ASP.NET Core, .NET, MERN &amp; MEAN |
| Tagline | Building reliable, maintainable web applications through backend engineering, full-stack development, and thoughtful software design. |

They appear in the hero, the contact panel, the footer, the page title, the meta
description and the JSON-LD `Person` schema.

---

## Editing content

Every editable value in `index.html` is marked with an `✏️ EDIT` comment.
Search for `EDIT` in the file to jump between them.

| What | Where |
|---|---|
| Portrait image | Hero → `<picture>` in `.hero__figure` — replace `portrait.jpg` / `portrait.webp`, keep the names |
| Hero profile links | Hero → `.hero__socials` list |
| Hero signal strip | Hero → `.hero__signal` (`Focus` / `Backend` / `Ecosystems` / `Status`) |
| Rotating specialisations | `main.js` → `ROTATIONS` array |
| Skill categories | `#skills` → 6 `.capability` panels |
| Skill chips | `#skills` → `.chips` lists (`.chip` for a mark, `.chip--concept` for a concept) |
| Tech stack groups | `#stack` → `.tech-group--feature` console, 2 `.tech-group--chain` (MERN / MEAN), 3 `.tech-group--compact` spec rows |
| Tech stack items | `#stack` → `.tech-tile` items and `.chain__step` steps |
| Database groups | `#stack` → `.stack-row` rows (Relational / NoSQL / Data access) |
| Projects | `#projects` → 3 `.project` blocks |
| Project preview frame | `#projects` → `.project__frame` (holds the local concept SVG) |
| Project links | `#projects` → `.project-action` buttons (see below) |
| Project concepts | `#projects` → `.concepts` lists |
| Engineering practices | `#practices` → 5 `.practice-node` blocks |
| Professional skills | `#professional` → 8 `.proskill` blocks |
| Contact links & email | `#contact` → `mailto:` and `data-copy` |
| Footer links | `#site-footer` → `.footer__links` lists |
| Page title / description | `<head>` |

### ⚠️ Project links are placeholders

The three real projects — **CityPulse**, **StudentApi** and **DVLD System** — are
described with their real categories, descriptions and stacks. Their *demo and repository
links* are not published yet, so both actions on each project are disabled buttons and the
project states this in plain text:

```html
<button class="project-action project-action--primary" type="button" disabled title="Live demo not published yet">View project</button>
<button class="project-action" type="button" disabled title="Repository link not published yet">Source code</button>
```

To publish a project, replace the button with a real link:

```html
<a class="project-action project-action--primary" href="https://github.com/Eng-Mohamed-Yaser/<repo>" target="_blank" rel="noopener noreferrer">View Project</a>
```

and delete that project's `.project__note` line. The same applies to the preview frame:
each one holds an original local SVG that explains the system — the CityPulse reporting
flow, the StudentApi layers, the DVLD domain — and is labelled as a **concept**, not an
application screenshot. Replace the `.project__frame` contents with a real
`<img src="assets/img/…" alt="…">` once you have one.

---

## Tech icons

Every technology mark is stored locally in `assets/img/icons/` (33 files) and referenced
with a relative path, so the page renders with no network access and no third-party
requests. Nothing is hot-linked.

| Original source | Local files |
|---|---|
| [Simple Icons](https://simpleicons.org) | TypeScript, React, Tailwind, .NET, OpenAPI, Express, PostgreSQL, Redis, Git, GitHub, GitHub Actions, Docker, Postman, Linux |
| [Devicon](https://devicon.dev) | HTML5, CSS3, JavaScript, Angular, Bootstrap, Node.js, MongoDB, SQL Server, SQLite, ADO.NET, C#, Kubernetes, Visual Studio, PowerShell |
| [skillicons.dev](https://skillicons.dev) | ASP.NET Core, Web API, VS Code |
| [thesvg](https://github.com/glincker/thesvg) | EF Core |
| jwt.io / NuGet | JWT, NUnit |

The files are byte-for-byte copies of the artwork that was previously loaded from those
CDNs — including the colour variants Simple Icons used to apply via the URL (the fill is
baked into the saved SVG). Filenames are stable and descriptive: `csharp.svg`,
`sqlserver.svg`, `github-actions.svg`, `nunit.png`, and so on.

**SignalR** and **T-SQL** have no published mark on those sources, so they stay as
hand-drawn inline SVGs in the markup — search `SignalR` / `T-SQL` in `index.html`.
**Docker Compose** has no mark at all, so it is rendered as a concept chip with a marker
instead of a badge. Every other tile is an official technology logo.

All icons are `loading="lazy"` and carry explicit `width` / `height`, so no item shifts when
its mark arrives. Every mark is framed in the same instrument plate, so a square brand badge and a
bare glyph read as one system; one that is a wordmark inside a square canvas carries
`.tech-tile__icon--fill`, and two darker marks carry `.tech-tile__icon--lift` so they stay
visible on the navy surface. If a local icon file is ever missing, `main.js` hides the image
and drops a neutral placeholder glyph in its place, so the console never shows a
broken-image glyph.

> The marks are trademarks of their respective owners and are used only to identify the
> technologies listed. Simple Icons is CC0; Devicon and skillicons.dev are MIT-licensed.
> Keep that attribution if you reuse the folder elsewhere. The exact source URL and
> licence for each file is recorded in [`assets/img/icons/SOURCES.md`](assets/img/icons/SOURCES.md).

---

## Design tokens

All values live at the top of `assets/css/style.css` under `:root`.

| Token | Value | Use |
|---|---|---|
| `--bg-void` | `#04070F` | page background |
| `--bg-deep` / `--bg-navy` | `#070C18` / `#0A1120` | gradient mid-tones |
| `--surface-1` / `-2` / `-3` | `#0D1626` → `#17253F` | panel surfaces |
| `--blue-core` / `--blue` / `--blue-soft` | `#2F6BFF` / `#6F9BFF` / `#A9C3FF` | primary actions, highlights, labels |
| `--violet` / `--violet-soft` | `#7C5CFF` / `#B6A4FF` | secondary accent |
| `--ice` | `#EAF1FF` | high-contrast text |
| `--text-1` / `--text-2` / `--text-3` | `#EEF3FF` / `#AAB8D1` / `#8B9AB7` | headings / body / meta |
| `--line` / `--line-soft` / `--line-lit` | white-blue at 17 % / 9 % / 33 % | resting / faint / hover borders |
| `--r-xs` … `--r-xl` | 6 / 10 / 16 / 22 / 32 px | chips → large frames |
| `--content` | `min(52vw + 340px, 1400px)` | section column cap and growth curve |
| `--hero-width` | `min(60vw + 340px, 1440px)` | the hero's slightly wider column |
| `--space-3xs` … `--space-3xl` | 4 → 96 px | spacing scale |

### Two content columns

Every section — hero, about, skills, tech stack, engineering, professional skills,
projects, contact and footer — uses the same `.container` class, so alignment is
identical everywhere and no section needs its own spacing:

```css
.container {
  width: min(calc(100% - var(--gutter) * 2), var(--content));
  margin-inline: auto;
}
```

`--content` is a fluid expression, not a fixed maximum: `52vw + 340px`, capped at
1400 px. That keeps the sections between **70 % and 86 %** of the viewport across the
tested desktops — 70.1 % at 1920, 76.1 % at 1440, 86 % at 1024 — while the
`100% − 2 × gutter` guard takes over on tablets and phones (≈90 % at 390 px). There is
no breakpoint jump in the column width; it changes continuously.

The hero keeps its own wider column because it carries a two-column composition:

```css
.container--hero { width: min(calc(100% - var(--gutter) * 2), var(--hero-width)); }
```

Backgrounds, nebula, stars and the orbital decorations still run full-bleed — only the
content is constrained.

`--text-3` is deliberately `#7D8CAA` rather than something dimmer — it is the *lowest* text colour
in the system and it still clears WCAG AA (5.9:1) on the page background.

### Responsive composition rules

Every multi-column block states the number of columns it needs, and the breakpoint is chosen
from the content rather than from device names:

| Block | Columns | Switches |
|---|---|---|
| Hero copy + portrait | 2 | ≤ 860 px — one centred column, portrait below |
| Project copy + visual | 2 | ≤ 1000 px — visual above the copy |
| Capability cards | 2 | ≤ 1040 px — one column |
| Contact statement + actions | 2 | ≤ 1040 px — one column |
| MERN / MEAN chains | 4 steps | 2 × 2 at ≤ 540 px |
| Tech feature grid | 4 | 2 at ≤ 860 px |
| Compact tech groups | label + body | stacked at ≤ 700 px |
| Engineering modules | ordinal + icon + copy | icon block at ≤ 860 px |
| Professional skills | 3 | 2 at ≤ 1200 px, 1 at ≤ 540 px |
| Footer | 4 | 3 at ≤ 1200 px, 2 at ≤ 700 px |

Every column track is `minmax(0, 1fr)`, so content can shrink instead of forcing the
page wider; nothing relies on a `transform: scale()` to fit.

The project card is a header band (`index` / `category` / `title` / `status`) over a
two-column body — concept artwork on one side, copy and implementation notes on the
other — and the sides alternate between cards. Below 1000 px the body stacks, the
frame relaxes to a wider ratio, and the status moves under the title.

### Motion & depth tokens

| Token | Value | Use |
|---|---|---|
| `--t-micro` | 170 ms | hover, focus, colour changes |
| `--t-base` | 280 ms | nav pill, buttons, panels |
| `--t-reveal` | 620 ms | section entrances |
| `--ease` / `--ease-out` | `cubic-bezier(.22,.68,.24,1)` / `(.16,.84,.28,1)` | transitions / entrances |

The stylesheet contains 13 `@keyframes` — two nebulae, a constellation drift, three
star-layer drifts, spark twinkle, one meteor, the hero core breathing, the orbital rings,
two node pulses, and the caret. All animate only `transform`, `translate` or `opacity`;
the caret and the satellite use the same one-line step/travel pattern.

The reveal animation uses the independent `translate` property rather than `transform`, so a
reveal can never strip a component's own transform transition.

### Cosmic environment

The background is a fixed, aria-hidden stack (`.cosmos`), painted in this order: base
gradient → two independent nebula bodies → the constellation artwork → three star
canvases → twinkling sparks → one meteor → fine grain → vignette. The two nebulae drift
on 130 s and 170 s cycles; the constellation rotates over 220 s — all slow enough to
read as depth rather than motion.

The starfield is **painted once** at device resolution (DPR capped at 2) into three
canvases — far, mid and near — with density expressed per CSS pixel, so the sky stays
balanced from a phone to a 4K monitor. Each layer is then moved only by CSS. A single
`resize` handler repaints them after a 180 ms debounce.

Scroll parallax comes from the same `requestAnimationFrame` batch that updates the nav:
it writes two unitless custom properties on `<html>` — `--scroll` (clamped to one
viewport) and `--progress` — and CSS turns them into star, nebula and progress-bar
transforms. There is no scroll listener on the starfield, no canvas loop and no pointer
tracking.

With `prefers-reduced-motion: reduce`, every CSS animation is switched off, the meteor
is hidden, `--scroll` is forced to `0`, the role rotator stops advancing, smooth
scrolling is disabled, and all reveal content is shown immediately.

### Rendering budget (deliberate constraints)

| Technique | Count | Why |
|---|---|---|
| `backdrop-filter` | **0** | the nav pill is a near-opaque gradient; blurring the sky behind it would cost a re-sample every frame for no visible gain |
| `filter: blur()` | **0** | large blurred regions are re-rasterised |
| `mask-composite` | **0** | extra composited layers per gradient ring |
| `will-change` | **0** | no permanently promoted layers |
| Pointer tracking in JS | **none** | no continuous mouse listeners |
| Animation loops in JS | **none** | the starfield is painted once per size and then moved by CSS |

Glass is a translucent navy gradient plus a hairline border and a soft shadow — the same
depth without a second blurred layer. Glows are radial-gradient layers; gradient borders
are plain translucent borders.

---

## Section map

| # | Section | Anchor | Nav |
|---|---|---|---|
| 01 | Home / hero | `#home` | Home |
| 02 | About | `#about` | About |
| 03 | Technical Skills | `#skills` | Skills |
| 04 | Tech Stack | `#stack` | Skills |
| 05 | Software Engineering & Architecture | `#practices` | Skills |
| 06 | Professional Skills | `#professional` | Skills |
| 07 | Projects | `#projects` | Projects |
| 08 | Contact | `#contact` | Contact |
| 09 | Footer | `#site-footer` | Contact |

The `01 / 09` counter in the lower-left and the active nav item are both driven by
scroll position (`main.js`). The `NAV_FOR` map in `main.js` routes `#skills`, `#stack`,
`#practices` and `#professional` to the **Skills** nav item, and `#site-footer` to
**Contact**. The mono section eyebrows are numbered with the same 01–09 sequence.

`main.js` caches the section offsets once and re-measures only on resize and after load, so the
scroll handler never forces a layout read. The load-time re-measure is deferred two animation
frames on purpose — reading rects inside the `load` handler forces a synchronous full-page
reflow (~140 ms) because the webfont swap has already invalidated the layout.

---

## Accessibility & performance notes

- Semantic landmarks (`header` / `nav` / `main` / `section` / `footer`), one `h1`, skip link.
- Visible `:focus-visible` rings on every interactive element.
- The active nav item is marked by **colour + a filled sliding pill**, never colour alone.
- Key engineering concepts (OOP, SOLID, Design Patterns) carry a chip **and** a brighter
  marker — never colour alone.
- Every text colour clears WCAG AA. Measured against the page background: headings
  18.1:1, body copy 10.1:1, muted meta 7.1:1, section labels 11.5:1.
- Mobile tap targets are ≥ 44 px.
- `prefers-reduced-motion: reduce` disables all animation, stops the role rotator,
  removes parallax and shows all reveal content immediately.
- The role rotator uses a reserved line height, so swapping the phrase never shifts the layout.
- All imagery has descriptive `alt` text; decorative SVG icons are `aria-hidden`.
- Icons are lazy-loaded, the hero portrait is `fetchpriority="high"`, and every image declares
  explicit `width` / `height` so nothing shifts on load.
- No horizontal overflow at 360, 390, 768, 1024, 1366, 1440 or 1920 px (`scrollWidth == clientWidth`).
- The sections below the hero sit between 70 % and 86 % of the viewport on the tested
  desktops, with a 1400 px cap, and expand to ~90 % on phones.
- The hero is never cropped: on short desktop viewports (≤ 960 px tall) it tightens its
  vertical rhythm instead of hiding anything, and it grows naturally on even shorter screens.
- The mobile hero is one centred column — copy, buttons, socials and portrait all share
  the viewport axis.
- Zero console errors; all 76 images load on a cold visit, served from the site itself —
  there are no third-party image requests.

---

## Deploying to GitHub Pages

```bash
git init
git add .
git commit -m "Personal website"
git branch -M main
git remote add origin https://github.com/Eng-Mohamed-Yaser/<repo>.git
git push -u origin main
```

Then in the repo: **Settings → Pages → Source → Deploy from a branch → `main` / `root`**.
The site is served from `https://<user>.github.io/<repo>/`.
