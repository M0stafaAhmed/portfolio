# Phase 2 — Cinematic reconstruction

## Design oracle
Owner-provided aerospace mockup (Turn 011): full-bleed framing, compact top copy, centered luminous MA globe, three colored orbit tracks, spacecraft, curved illuminated Earth horizon, four luminous cards immediately beneath. Preserve working links, 15 pages, local assets, visible attribution. Do not represent simulated telemetry as live measurements.

## Design changes
- Remove outer width cap on home, use 8–18px frame and responsive stage height rather than an unbounded width-derived scene height. Compact header/intro; keep project grid closer to initial viewport.
- Actual Webb and Milky Way imagery with CSS color treatment and dark central contrast.
- Render Earth horizon from local day/night maps with a spherical projection, illuminated cities, atmosphere and sunrise. NASA photograph remains a fallback; rendered horizon is artistic, not an astronomical observation.
- Single WebGL2 renderer produces the static horizon canvas, two satellite sprites using the actual NASA TDRS GLB, and a dark purple textured central sphere. Existing vector orbits and links still own movement; no continuous GPU loop in Phase 2.
- More luminous orbit layers, HUD readouts and project-card projected terrain/radar art. Credits after selected work; no agency endorsement.
- Mobile geometry and labels adjusted; ordinary UI honors system motion preferences; the site orbit preference remains explicit.

## Gates
Static tests, exact asset checks, actual software WebGL pixels for globe and horizon, GLB sprite replacement, image decode, desktop initial-viewport project visibility, no-JS fallback, broad browser regression, screenshot artifact, owner visual acceptance. Cloud software-rendering evidence is not owner GPU performance. No pixel-perfect claim. Phase 3 will handle continuous globe rotation, 3D spacecraft pose, trail choreography and theme transitions.
