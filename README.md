# Mostafa Ahmed — MA / Signal
A static multi-page engineering portfolio covering cybersecurity, systems engineering and independent AI research. One canonical homepage and one shared navigation, appearance and motion architecture.

## Build and verify
Requires Node.js 22 or newer.

    node build.mjs
    node --test tests/site.test.mjs
    python -m http.server 8000 --directory dist

Vercel serves only `dist/`. The build produces 24 pages and local assets; no external font or rendering-library runtime is required. Production promotion requires owner approval.

## Architecture
- `build.mjs`: canonical page generation and project manifest; `site/project-details.mjs`: engineering case-study detail.
- `site/kinetic.mjs`: original SVG artwork and Signal Architecture transition; `site/styles.css`: shared responsive layout and motion.
- `site/theme.js` and `site/app.js`: theme, saved display settings, opt-out, viewport-scoped animation, navigation and project search.
- `tests/site.test.mjs`: independent route/link/fragment checks, settings and visibility recovery contracts.
- `tests/kinetic_browser.py`: browser regression for the current portfolio; the verification workflow runs Chromium, Firefox and WebKit.
- `docs/phase5-verification.md`: observed acceptance evidence and limitations.

Historical original and rejected orbital/scene-lab source, assets and experiments remain in repository history/source for provenance; none is copied to the deployed build. The historical asset/scene workflows remain restricted to their development branch; they are not the active product gate.

## Professional evidence
Project access labels distinguish public, private and local work; private case studies provide high-level explanations without distributing private source, logs, datasets or model weights. Published metrics are source-backed snapshots with limitations, not independent new benchmarks. Design and font references are accessible on the credits page.

## Release
Review-branch previews are separate from production. Run current static/browser checks, review the exact candidate, and obtain owner approval before merging. Browser lab timing is not a physical-device or GPU benchmark.
