# Mostafa Ahmed — Engineering Atlas

Portfolio V2 review candidate. Static HTML generated from a dependency-free Node.js build; client JavaScript is optional enhancement for theme and project filtering.

## Build and test

Requires Node.js 22 or newer.

```sh
node build.mjs
node --test tests/site.test.mjs
python -m http.server 8000 --directory dist
```

Vercel builds and publishes only `dist/`. Production promotion requires owner approval. The original root index.html, styles.css and script.js are preserved as the pre-V2 source baseline; they are not served by the V2 build. Historical Firebase config is retained but is not used by the Vercel build.

## Evidence and privacy

Project case studies describe public source and supported public professional evidence. Independent AI research is represented at a general discipline level only. No private engagement records, unpublished research source, personal documents, access credentials or unverified qualifications are included. Application-generated course records are not accredited certifications.

## Profiling

`tools/profile_portfolio.py` measures repeated cold/warm desktop and emulated-mobile browser samples. Use matched environments and exact revision labels. Do not treat source size, lab results or browser callback intervals as field performance or GPU measurements. See the verification workflow for repeatable matched baseline/candidate runs.

## License

Proprietary; all rights reserved. See LICENSE for terms and third-party boundaries.

## Phase 1 cinematic asset foundation

`site/space/manifest.json` pins the imported Earth texture, NASA TDRS GLB and Three.js r180 modules by exact source Git blob SHA. `site/space-assets.mjs` checks hashes and copies only reviewed assets. The optional image acquisition workflow validates bounded public source downloads, converts them to WebP, records hashes and commits only the approved asset outputs to the unchanged development branch. The regular build never downloads remote assets. All images are locally hosted; visible credits accompany the hero. The optional WebGL globe renders a static texture prototype; CSS fallback remains available. The TDRS asset and GLTFLoader are staged for Phase 2/3, with a browser parse contract. Orbital motion is enabled by default even under system reduced motion; a persistent site pause control is available, while ordinary UI reduced-motion preferences are retained. See `docs/phase1-rendering.md` for gates and limitations.

## Phase 2 cinematic composition

`site/cinematic.css` implements the full-viewport visual composition. `site/globe.js` uses one optional WebGL2 context to create a textured central globe, a curved day/night-map Earth horizon with atmospheric shader, and two satellite sprites rendered from the pinned NASA GLB. The static photo, CSS globe and vector satellites remain functional fallbacks. Rendering is one-time per page, not the Phase 3 motion engine. See `docs/phase2-cinematic.md` for acceptance and limitations.
