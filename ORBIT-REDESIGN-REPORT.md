# ORBIT redesign and verification

## Result

The portfolio now uses a consolidated responsive design with a deep-space palette,
a Mohamed Yasser navbar, an arched portrait, orbital geometry, and restrained blue/violet
lighting. HTML, CSS, vanilla JavaScript, the existing self-hosted fonts, portrait,
personal details, and project descriptions remain the foundation. No framework,
build system, or runtime dependency was added.

## Changes

- Navigation uses the original compact pill layout, accessible current-location
  semantics, and a mobile menu that closes on selection, Escape,
  outside click, and resizing to desktop. Escape returns focus to its toggle.
- The hero paints immediately and gives the project and contact actions greater
  prominence. The portrait and geometry adapt to a stacked tablet/mobile layout.
- About, skills, technology groups, engineering practices, and professional skills
  have clearer typography, spacing, and responsive grouping.
- Three original local SVG illustrations explain the CityPulse system,
  StudentApi architecture, and DVLD domain. They are labeled as concepts rather
  than product screenshots.
- Contact includes a selectable email link and copy feedback. Failed clipboard
  fallbacks no longer claim success.
- Buttons use the original rounded styling, animated light sweep, hover glow,
  lift, and moving arrows. The navbar displays Mohamed Yasser. The pause/resume
  motion control was removed at the owner's request.
- Motion follows live operating-system preference changes.
  Reduced motion disables animation and smooth scrolling. Content and mobile
  navigation remain available when JavaScript is disabled.
- Section positions are refreshed when layout dimensions change, keeping the
  active navigation and section counter accurate after fonts or images settle.

## Modified files

| File | Purpose |
| --- | --- |
| `index.html` | Branding, copy, actions, accessible labels, project artwork |
| `assets/css/style.css` | Consolidated visual system and responsive layouts |
| `assets/js/main.js` | Motion, navigation, section tracking, clipboard feedback |
| `assets/img/project-citypulse.svg` | Civic reporting system concept |
| `assets/img/project-studentapi.svg` | API architecture concept |
| `assets/img/project-dvld.svg` | Desktop application domain concept |
| `README.md` | Link to current validation results |
| `ORBIT-REDESIGN-REPORT.md` | This implementation and validation record |

## Responsive verification

Chrome was exercised through temporary Playwright tooling against the local
preview at `http://127.0.0.1:8127/`. Screenshots were inspected at all seven
requested viewport sizes. Every tracked section was checked for horizontal
overflow and content extending outside the viewport.

| Viewport | Layout | Overflow | Runtime errors / broken images |
| --- | --- | --- | --- |
| 1920 x 1080 | Desktop, two-column hero | None detected | 0 / 0 |
| 1440 x 900 | Desktop, two-column hero | None detected | 0 / 0 |
| 1366 x 768 | Compact desktop | None detected | 0 / 0 |
| 1024 x 768 | Compact desktop | None detected | 0 / 0 |
| 768 x 1024 | Stacked tablet | None detected | 0 / 0 |
| 390 x 844 | Mobile menu and stacked content | None detected | 0 / 0 |
| 360 x 800 | Narrow mobile | None detected | 0 / 0 |

The desktop and mobile section screenshots, plus all three project cards, were
also reviewed. Final hero captures waited for font readiness and portrait decode;
project captures waited for reveal transitions to finish.

## Initial redesign functional and accessibility checks

These results describe the initial redesign before the follow-up restoration of
the original navbar and button effects and removal of the motion control.

- Motion pause state and actual CSS animation pause passed at all seven sizes.
- Live reduced-motion checks passed at all seven sizes.
- Copy-email confirmation and clipboard contents passed at all seven sizes.
- Mobile open, destination close, Escape, focus return, and desktop-resize close
  passed at both mobile sizes.
- The page-bottom counter reached `09` and the active link was Contact at every
  size. No duplicate IDs or broken internal anchor targets were found; the page
  has one H1.
- Axe WCAG 2 A/AA and WCAG 2.1 A/AA scans reported zero violations at 1440 x 900
  and 390 x 844, including the expanded mobile navigation. The initial label
  mismatches on the brand and motion button were corrected before these scans.
- A JavaScript-disabled mobile check confirmed visible hero content and navigation.
- No failed network requests or browser console errors were recorded in the
  seven-viewport run.
- `node --check assets/js/main.js` and `git diff --check` passed.

Verification dependencies and generated screenshots are outside the repository
under `C:\Users\yasr4\AppData\Local\Temp\opencode\orbit-validation`.
The detailed machine-readable results are in `results/validation.json`, with
screenshots in the same directory.

## Remaining limitations

- Project demo and source buttons remain disabled because the real destinations
  have not been supplied. No URLs or project screenshots were invented.
- Existing technology icons still use external CDNs. They loaded successfully
  during this run, but remain dependent on those services.
- Testing used Chrome on Windows with emulated viewport sizes. Safari, Firefox,
  physical mobile devices, and assistive-technology user testing were not run.
  Automated accessibility scans do not establish complete WCAG conformance.
- No new Lighthouse or production performance score is claimed. Historical
  performance reports refer to earlier revisions.

## Navbar and button follow-up

Restored the compact pill navbar with the name Mohamed Yasser and the original
button light sweep, hover glow, lift, and moving arrows. Removed the pause/resume
motion button and its supporting code. Operating-system reduced-motion support
remains active.

Chrome checks passed at all seven listed viewports for navbar branding, absence
of the motion control, horizontal overflow, navigation, reduced motion, and
JavaScript runtime errors. Mobile menu open/close and Escape focus return passed.
Desktop button hover checks confirmed the light sweep, glow, lift, and arrow
movement. JavaScript syntax and Git whitespace checks also passed. The full axe
scan above describes the initial redesign and was not completed for this follow-up.

Git history records publication of these changes; no deployment validation is claimed.
