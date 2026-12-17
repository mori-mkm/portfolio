# Current Task

> One active task. Status stays `planned` until execution actually starts.

## Task

ID: LEANER-CASE-STUDIES
Title: Simplify project case studies and Home project rows (ADR-023)
Status: done — verified on branch `feat/samurai-orbita-redesign` (HEAD `ea6b27d`); not committed, awaiting the user's visual review.

## Scope

IN: Home project rows, `src/content/projects.ts`, `src/app/[locale]/projects/[slug]/page.tsx`, `src/components/mori/Zoom.tsx`, case-study CSS, docs (ADR-023, architecture, evidence, progress).

OUT: identity, brandbook, About/Experience, SEO, contact stack, dependencies, product repositories, new metrics.

## Acceptance criteria

- [x] Home rows: name + question + link; no evidence lines (EN + PT).
- [x] Section matrix: DataLab and AI Closer = problem, how it works, evaluation, stack; Empório and Procurement add results. No role, decisions, limitations or "where it stands" sections.
- [x] No new metric; DataLab evaluation qualitative; caveats kept next to the numbers they qualify.
- [x] Empório screenshot: compact preview + accessible native modal (Escape, focus return, scroll lock, reduced motion).
- [x] `npm run verify`, `git diff --check`; 12 pages × 5 widths with no overflow, console errors or empty sections.
