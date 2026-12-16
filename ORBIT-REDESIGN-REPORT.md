# ORBIT — redesign and verification

## Result

The portfolio is a single-page observatory: a layered cosmic environment behind a
fluid editorial layout, with the hero as the focal body and each section as an
orbital zone. HTML, CSS, vanilla JavaScript, the self-hosted fonts, the portrait,
personal details and project descriptions remain the foundation. No framework,
build system or runtime dependency was added.

This revision rebuilt the visual system rather than patching it: a new token set,
a nine-layer background, a redesigned hero composition, a card-based project
layout, a fluid content column, and a rewritten interaction layer. The existing
behaviour contract — navigation, mobile menu, section tracking, counter, role
rotator, copy email, icon fallback — is intact.

## What changed visually

- **Cosmic environment.** Base gradient, two slowly drifting nebula bodies, the
  original constellation artwork, three canvas star layers at different depths,
  individually timed spark twinkles, one long-period meteor, fine grain and a
  vignette. Stars parallax against scroll from the same rAF batch as the nav.
- **Navigation.** The pill is now a thin glass capsule with a lit top edge; the
  active item is a sliding gradient pill. A two-pixel reading-progress bar sits
  above the page. On mobile the nav becomes a full-width bar with a panel menu.
- **Section counter.** The old bottom-left text is now a vertical instrument at
  the left edge: a 54 px rail filled by scroll progress, with `01 / 09` beneath.
- **Hero.** New field rings behind the focal body, a larger portrait plate with
  three orbit rings, four pulsing nodes and a satellite travelling the outer
  ellipse on `offset-path`. A four-column signal strip (Focus / Backend /
  Ecosystems / Status) grounds the composition without inventing statistics.
- **Section heads.** Numbered index chips, a hairline rule, larger display
  headings and a consistent 60-character lead.
- **Skills.** Six capability cards with a corner ordinal, icon, hairline and
  chips. The architecture card now lists its principles as concept chips instead
  of duplicating the Engineering section.
- **Tech stack.** A full-width `.NET` feature console with a four-column tile
  grid, the MERN/MEAN chains, and compact label/body rows for the shared layers
  and tools.
- **Engineering.** Five modules on a vertical spine with icon plates, two-column
  detail lists and emphasised key practices.
- **Projects.** Each project is now a full-width card with a header band (index,
  category, title, status) and a two-column body that alternates sides. The local
  concept SVGs sit in a framed grid with an arc, an index mark and a caption.
  Disabled actions still state that links are not published.
- **Contact and footer.** The contact panel is a two-column card with a light
  wash, survey rings and grouped actions/links; the footer gains an aligned
  hairline and tighter link rhythm.

## Content changes

- Hero lead rewritten around the end-to-end promise (data model → API →
  interface). Actions are "Explore my work" and "Start a conversation".
- Rotator list rewritten and shortened; the first line now matches the list
  (`ASP.NET Core API engineering`).
- About tightened: the second paragraph explains backend depth and front-end
  reach in one pass; "What I Build" items are shorter; the closing paragraph
  keeps the design/quality claim without repeating the practices list.
- Skills card 04 became chips (OOP, SOLID, Layered, Clean Architecture, DI,
  Design Patterns, Separation of Concerns) to remove duplication.
- Professional skills and project copy shortened; project categories and status
  labels normalised; implementation notes replace the older "concepts" heading.
- No employment, years of experience, certifications, awards, testimonials,
  metrics, deployments or screenshots were added. Project links remain
  intentionally unavailable.

## Verification

Chrome was driven at a 1000 × 700 window (DPR 1.5625). Because the browser
exposes no viewport emulation, a temporary same-origin harness
(`__preview.html`, deleted before delivery) rendered `index.html` in an iframe at
exact CSS widths, with scaling only for capture. Layout measurements were taken
inside the iframe document.

| Viewport | Layout | Horizontal overflow | Console errors | Broken images |
| --- | --- | --- | --- | --- |
| 1920 × 1080 | Two-column hero, 70.1 % content column | None | 0 | 0 |
| 1440 × 900 | Two-column hero, 76.1 % column | None | 0 | 0 |
| 1366 × 768 | Compact desktop, hero fits | None | 0 | 0 |
| 1024 × 768 | Stacked about, 2 × 2 skills | None | 0 | 0 |
| 768 × 1024 | Centred hero, stacked projects | None | 0 | 0 |
| 390 × 844 | Mobile menu, single column | None | 0 | 0 |
| 360 × 800 | Narrow mobile | None | 0 | 0 |

Checked on every run: `documentElement.scrollWidth == clientWidth`; all tracked
sections and footer present; every `a[href^="#"]` resolves; 76 images, all with
`alt` and explicit dimensions, 0 broken; **0 third-party requests** — every icon,
font, portrait and SVG is served from the repository; no duplicate IDs; balanced
markup; CSS braces balanced; `node --check` clean.

Interaction checks:

- Mobile menu opens (aria-expanded, panel visibility), closes on destination
  selection, on Escape (focus returned to the toggle) and on outside click.
- The desktop active pill moves to the current section; the counter and progress
  rail track scroll; the bottom of the page pins the counter to `09`.
- The role rotator advances on its interval and freezes when the document is
  hidden.
- Copy email succeeds with real keyboard activation and shows `Copied ✓`, then
  restores its label after 2.6 s. If the clipboard is blocked (as it is inside
  the iframe harness), it shows a short instruction and restores itself instead
  of claiming success.

Not run this round: axe or Lighthouse scans, Safari/Firefox, physical mobile
devices, screen-reader user testing, or a live `prefers-reduced-motion` toggle.
The reduced-motion rules are present in CSS and JS (animations off, parallax
pinned to zero, rotator frozen, reveals shown) but were not re-emulated in this
environment.

## Modified files

| File | Purpose |
| --- | --- |
| `index.html` | Cosmic layers, hero composition, section heads, project cards, copy |
| `assets/css/style.css` | Full visual system, fluid column, responsive and print rules |
| `assets/js/main.js` | Starfield, parallax, progress rail, preserved interactions |
| `assets/img/project-*.svg` | Three local concept illustrations (pre-existing this round) |
| `assets/img/icons/` | 33 local copies of the technology marks that were previously hot-linked from public CDNs |
| `README.md` | Updated structure, tokens, breakpoints, cosmic/runtime notes, icon provenance |
| `ORBIT-REDESIGN-REPORT.md` | This record |

## Remaining limitations

- Project demo and repository buttons stay disabled because the real destinations
  have not been supplied. No URLs or product screenshots were invented.
- Technology icons are now served from `assets/img/icons/`, so there are no
  third-party image requests. The folder holds copies of Simple Icons, Devicon,
  skillicons.dev, thesvg, jwt.io and NuGet artwork; the marks remain trademarks of
  their owners and those licences still apply if the folder is reused.
- Testing used Chrome on Windows with an iframe at exact CSS widths, not physical
  devices. Scaling for capture can make text look softer than it is.
- Automated accessibility scans and real reduced-motion emulation were not part
  of this round; contrast ratios were computed from the final tokens instead.
- No Lighthouse or production performance score is claimed.

The work is committed to the repository on `feature/orbit-portfolio-enhancement`.
