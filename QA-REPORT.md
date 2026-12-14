# QA report: DCG-Design-Studio

## Check 1 (2026-12-15): FAIL

Build clean; facts word for word against the PDFs and draft site; contacts real; logo byte-identical; all 36 photos client's own and credited; every DESIGN.md motion pick built; reduced motion and failsafe OK; no console errors. Real browser: no sideways scroll at 375/1440 (shots.mjs flagged the clipped film grain; false alarm).

Fixes needed:
1. Signature service cards had no hover/focus state of their own.
2. Scandinavian Home thumbnails opened in the lightbox without a 3D label (alt "Scandinavian Home, room view"); thumbnail buttons said only "Open photo".
3. Zoom-out band shrank into a rounded card (library 28px radius) against DESIGN.md's square corners.
4. "Hover the board for a closer look" shown on phones that can't hover.
5. Footer wordmark letters aria-hidden; aria-label on a plain <p> may not be read.
6. Tool: shots.mjs should exclude `.grain` from wide elements.

Applied: 1 gold border + soft shadow on card hover/focus-within; 2 3D renders get "3D visualization of …" alt, every thumbnail aria-label names the photo; 3 library zoom-out.ts now reads `--zo-radius` (default 28px), set to 0 here, re-copied; 4 sentence shown only on hover-capable screens; 5 sr-only name inside the wordmark; 6 `.grain` added to shots.mjs exclusions.

## Recheck 1 (2026-12-15): PASS

All 6 fixes verified in a real browser (Playwright): card hover/focus-within gold border; 3D-labelled alt and aria-labels on thumbnails; zoom-out band square (`--zo-radius: 0px`, library default still 28px); hover sentence hidden on touch at 375; wordmark read as "DCG Design Studio"; shots.mjs overflowX false at 375 and 1440, no broken images; scan.mjs 0 hits. No regressions, no console errors.
