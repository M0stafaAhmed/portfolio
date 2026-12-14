# Performance optimization — font delivery

## Change

The approved motion, SVG artwork, colors and route transitions are unchanged. The three locally hosted WOFF fonts are subset to the Latin, punctuation, arrow and geometric-symbol ranges used by this English-language site. The build copies only the subsets to `dist`; original licensed font files remain in `site/fonts` as source masters. The OFL license files continue to ship.

The shared page head preloads the three fonts already used throughout the site. Their URLs include a SHA-256 fingerprint, so Vercel can cache them as immutable for one year without leaving visitors with stale font files after a future update.

## Recorded payload

| Font | Original | Shipped subset | Reduction |
|---|---:|---:|---:|
| DM Sans regular | 29,872 B | 24,264 B | 18.8% |
| DM Sans bold | 30,104 B | 24,396 B | 19.0% |
| Space Grotesk bold | 41,640 B | 26,516 B | 36.3% |
| **Total** | **101,616 B** | **75,176 B** | **26,440 B (26.0%)** |

These are local file sizes before CDN content encoding. They do not establish end-to-end load-time improvement.

## Updating the subsets

The source masters are the `.woff` files without a fingerprint. Recreate the subsets with FontTools `pyftsubset`, using `--flavor=woff --unicodes='U+0000-024F,U+2000-206F,U+2190-2193,U+25A0-25FF' --layout-features='*' --name-IDs='*' --name-languages='*'`. Store each resulting font as base64 in its matching `.woff.b64` source file; the build decodes that text into the binary WOFF asset. Recompute each output's SHA-256 prefix, then update its filename in `site/styles.css` and `build.mjs`. Keep the appropriate OFL license files in `dist/assets/fonts`.
