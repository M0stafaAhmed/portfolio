# Phase 1 — Asset and rendering foundation

## Scope
Keep all 15 pages, project data and production revision intact. Replace home-only fixed-width wrapper with near-full-viewport width. Preserve existing orbital paths/links and add the explicit site motion preference. Do not claim final visual fidelity.

## Sources
See site/space/manifest.json for exact source commits, licenses, blob SHA values, source image URLs, intended modifications and budgets. NASA asset use must not imply endorsement. Three.js MIT license is redistributed alongside its unchanged modules. No new artwork is generated.

## Runtime architecture
HTML and CSS remain the primary site. Existing SVG and orbit controller remain the interaction layer. A local CSS-textured sphere is the fallback; optional WebGL2/Three.js renders one textured 256px sphere when visible. No continuous GPU render loop in Phase 1. The self-contained NASA TDRS model is imported and parsed by the browser test, not yet used as moving spacecraft. Optional remote images are acquired only by a bounded CI job, then stored as checksum-verified WebP snapshots. No runtime external image CDN or dependency fetch. Image candidate failures are reported; an absent image leaves the previous procedural fallback.

## Acceptance
- Exact pinned binary/source hashes and license provenance.
- Full-width home at desktop/mobile sizes, no horizontal overflow, existing routes remain usable.
- Texture fallback and optional WebGL prototype, local GLB parse.
- Explicit pause persists even under OS reduced motion.
- CI acquisition reports, checksum validation and preview deployment for resulting snapshot.
- Visual review and GPU/frame budget remain Phase 2/3/5 requirements. A fallback render is not proof that WebGL succeeded on the owner device.

## Acquisition evidence

Run 49042796821 completed successfully. Asset snapshot commit `7f06154546c2e5840c84e87b1e15907b66286307` records all four successful downloads in `site/space/acquired.json` (391,244 optimized bytes total). The first workflow revision failed YAML parsing; commit `6d10bda383eb05564d1bd518bc7f7a5bd0dca0da` fixed it. Asset publish build passed both static suites, and Vercel preview reached READY. A dedicated software WebGL browser smoke now requires actual nontransparent rendered pixels, image decode, GLB mesh parsing and no-JS fallback. Actual owner-device hardware performance and visual approval remain outstanding.
