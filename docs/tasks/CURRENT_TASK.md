# Current Task

> One active task. Status stays `planned` until execution actually starts.

## Task

ID: SAMURAI-ORBITA-REDESIGN
Title: Integrate the approved Samurai & Órbita identity, rewrite EN/PT copy, add sourced case-study pages and the brandbook (ADR-022)
Status: done — verified on branch `feat/samurai-orbita-redesign` (from `fix/career-facts` @ `49b9e41`); not committed, not pushed.

## Scope

IN: UI layer from the approved ZIP (Shell, globals.css, brand assets), Home, `/[locale]/projects/[slug]`, `/[locale]/brandbook`, locale root layout + metadata, content (`home.ts`, `projects.ts`), `docs/PROJECT_EVIDENCE.md`, ADR-022, architecture/progress notes.

OUT: contact API / Supabase / Resend / Turnstile code (unchanged), dependencies, deploy, push, merge.

## Acceptance criteria

- [x] Hero exactly as approved (title, one sentence, "Ver projetos ↓", original samurai PNG converted losslessly in alpha).
- [x] Four projects in order; each Home row = name + question + one piece of evidence + link.
- [x] Each case study: opening, problem, role, results (or "where it stands"), how it works, decisions, evaluation, limitations, stack, next project. Every number sourced in `docs/PROJECT_EVIDENCE.md`.
- [x] AI Closer shows no metrics, links or confidential data.
- [x] Brandbook at `/en/brandbook`, `/pt/brandbook`, linked from the footer; copyable palette; SVG + DESIGN.md downloads.
- [x] Contact form, API and validations unchanged and rendered (no message sent).
- [x] `npm run verify` passes; no horizontal overflow or console errors at 375/768/1024/1440/1920 on Home, 4 case studies and brandbook (EN + PT); keyboard focus visible; reduced motion respected.
