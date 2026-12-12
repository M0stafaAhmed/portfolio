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
