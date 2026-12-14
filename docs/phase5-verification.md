# Phase 5 — acceptance evidence (in progress)
Baseline: review branch 3951a60f0e3a0ec1a2ad7773a8c2b9849cb33f35; production d58640be2f59bfbb65b69b6ec18b560a7023d385. No production promotion authorized.

## Method and criteria
Thinking sources retrieved from main: SW-ARCH-01 (bece824a), SW-TEST-01 (53b80a66), ART-DESIGN-01 (b9889e3f), SW-PERF-01 (b758593b). Treat the visitor journey and independent route inventory as the oracle, not existing green tests. Positive and negative filtering, navigation, theme persistence, errors and history restoration are distinct checks. Design acceptance is separate from technical verification; do not lower visual quality for performance.

## Executed baseline
- Build: 24 routes; original five static suites passed.
- Independent HTML parse: 463 internal anchors, no missing targets/fragments, duplicate IDs or unnamed links detected; 21 unique HTTPS external destinations identified but their live availability not yet verified.
- Live desktop Chromium, 1363 x 936, exact Vercel preview: Home, Expertise, Work, decision-model detail. Dark theme; library 17/17, AI 9/17, impossible search 0/17 with empty state, decision-model search 1/17. Switching to light succeeded. Immediate Home click during theme transition did not navigate; repeat after transition succeeded. Back/forward restored the expected paths and light theme, without stuck curtain or horizontal overflow at observed viewport. This is not proof of BFCache eligibility.
- Candidate repair: make view-transition layer non-intercepting; cancel an in-flight theme transition when a cross-route navigation starts or theme is toggled again. Preserve existing 650 ms reveal and 260 ms route curtain. Sixth static suite checks exact public route/fragment inventory, uniqueness and recovery wiring. Runtime retest required on repaired deployment.
- Payload measurement, not network timing: baseline homepage HTML 22,633 bytes (5,724 gzip); expertise HTML 48,357 (8,044 gzip); work HTML 44,738 (7,441 gzip); decision-model HTML 17,149 (4,577 gzip). Repaired CSS 35,339 (8,473 gzip), JS measured before final minor cleanup 5,304 (2,019 gzip), theme JS 346 (212 gzip). No inference of actual transfer encoding, GPU rendering or owner's laptop experience.

## Remaining gates
Retest repair on exact preview. External links, contact links, actual missing-route status and recovery, keyboard focus/accessibility and theme contrast, mobile viewport and other browsers, controlled repeated cold/warm timings and real device animation quality. Local Chromium launcher is present but executable missing, so local Playwright responsive/benchmark testing initially blocked; cloud desktop provides only observed browser evidence. No release approval yet.

## Immediate theme/navigation retest
The first candidate (a1793eeaa70efe80da27bff65491b41c758139a3, deployment dpl_CEpGshg4wmnPhEVx3sZUrH7rx6N2) still swallowed the immediate Home click; after the transition settled it worked. Static success is not runtime success. Replaced snapshot-based theme transition with a non-interactive, decorative radial reveal (650 ms) and selected surface/color easing (240 ms). Theme storage, shared shell, route curtain, and regular links are unchanged. The animation is visually different from the previous snapshot wipe. Retest exact new preview before closing defect.
