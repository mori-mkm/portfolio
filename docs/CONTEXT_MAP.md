# Context Map

> Maps a task area to the exact spec sections to read and the code most likely to change. Do not read `PORTFOLIO_SPEC.md`, `HOME_WIREFRAME.md`, or `PROJECT_CONTENT.md` in full for a task — they total ~11,000 lines combined. Grep the section number/heading below and read only that range.

Legend: `SPEC` = `docs/planning/PORTFOLIO_SPEC.md`, `WIREFRAME` = `docs/planning/HOME_WIREFRAME.md`, `CONTENT` = `docs/planning/PROJECT_CONTENT.md`.

> **ADR-022 (2026-12-16):** the per-section components listed below were deleted. All Home markup is in `src/app/[locale]/page.tsx`, header/footer in `src/components/mori/Shell.tsx`, case studies in `src/app/[locale]/projects/[slug]/page.tsx` + `src/content/projects.ts` (numbers sourced in `docs/PROJECT_EVIDENCE.md`), brandbook in `src/app/[locale]/brandbook/page.tsx`, styles in `src/app/globals.css`. Spec sections below still describe content intent, not current layout.

## Home section order (current — ADR-021)

Hero → 01 Professional Impact (`#impact`) → 02 Selected AI & Data Projects (`#projects`) → 03 Experience → 04 Other Work & Research (`#other-work`) → 05 About → 06 Capabilities → 07 Contact. Copy source: `src/content/home.ts`; boundaries: CONTENT §95. Sections below that predate ADR-021 point at historical spec ranges — check ADR-021 first.

## Global product / brand / UX principles

Read: SPEC §1-3 (Visão do produto, Referências, Princípios de UX), §22 (Identidade visual)
Use for: global identity, positioning, product-level decisions
Likely code: none directly — informs everything

## Navigation / Header

Read: SPEC §7 (Navigation), WIREFRAME §7 (00 / Navigation) incl. §7.6 Mobile navigation, §7.7 Language switcher
Likely code: `src/components/layout/Header.tsx` (not created yet), `src/content/home.ts`, `src/lib/i18n.ts`

## Hero

Read: SPEC §8 (Hero), WIREFRAME §8 (01 / Hero), WIREFRAME §9 (Mobile Hero)
Likely code: `src/components/sections/Hero.tsx` (not created yet), `src/content/home.ts`

## About

Read: SPEC §9 (01 / About), WIREFRAME §10 (01 / About), WIREFRAME §11 (Mobile About)
Likely code: `src/components/sections/About.tsx` (not created yet), `src/content/home.ts`

## Selected Work (Home section)

Read: SPEC §10 (02 / Selected Work), SPEC §11 (Project Card), WIREFRAME §12-20 (Selected Work + per-project wireframes + mobile)
Content: current order is 01 DataLab OS, 02 Empório AI Assistant, 03 AI Closer (private, in development — CONTENT §95.2), 04 Procurement Intelligence (ADR-021); CONTENT §1 summarizes the current allocation. Per-project sections: CONTENT §93 (DataLab OS), §94 (Empório AI Assistant — technical case, fictional store, claim boundaries), §8 (Procurement Intelligence), §43 (Employee Attrition) — grep the project name for its block, don't read all projects for a one-project task.
Code: `src/components/sections/SelectedWork.tsx`, `src/components/ui/ProjectFeature.tsx`, `src/components/ui/ProjectMediaStage.tsx` (media union diagram | image | video, 16:10 stage), `ProjectVisual.tsx`, `ProjectVideo.tsx` (Client), `src/content/home.ts`, `public/projects/`

## Project pages (`/[locale]/projects/[slug]`)

Read: SPEC §12 (/projects), plus the specific project's CONTENT block only (grep the project name)
Likely code: `src/app/[locale]/projects/` (not created yet)

## Case Studies

Read: SPEC §13-14 (Case Studies + official Case Study template), WIREFRAME §21 (03 / Case Studies)
Content: CONTENT §2 (V1 Case Studies) for scope, then the specific case study block only
Likely code: `src/app/[locale]/case-studies/` (not created yet)

## Experience

Read: SPEC §15 (04 / Experience), WIREFRAME §22-23 (04 / Experience + mobile)
Likely code: `src/components/sections/Experience.tsx` (not created yet), `src/content/home.ts`

## Other Work & Research (ADR-021 — replaces Case Studies + Research & Recognition on Home)

Code: `src/components/sections/OtherWork.tsx`, `src/content/home.ts` (`otherWork`). Items: Steel Indicator, Employee Attrition · Developer Market Research, Wavelet, FarmIA, Retail.

## Professional Impact (ADR-021)

Code: `src/components/sections/ProfessionalImpact.tsx`, `src/content/home.ts` (`professionalImpact`). Numbers come only from Experience (CONTENT §95.1).

## Research & Recognition (historical section — now a group inside Other Work)

Read: SPEC §16 (05 / Research & Recognition — finalized M1-06, ADR-013) + §17 (Research vs Writing), WIREFRAME §24-25 (05 / Research & Recognition + mobile)
Content: CONTENT §92 (Research & Recognition — Wavelet thesis, FarmIA, Retail Sales Forecasting; the only 3 V1 items)
Code: `src/components/sections/OtherWork.tsx` (ResearchRecognition.tsx removed by ADR-021), `src/content/home.ts`
Note: the pre-ADR-012 4-topic Research draft (Economic Index Construction, Shapley Driver Decomposition, Survival Analysis, Forecasting Workforce Dynamics) is obsolete — kept only in a collapsed historical note in SPEC §16 / WIREFRAME §24-25, do not implement it.

## Capabilities

Read: SPEC §18 (06 / Capabilities — finalized M1-07, ADR-007 applied), WIREFRAME §26-27 (06 / Capabilities + mobile)
Code: `src/components/sections/Capabilities.tsx`, `src/content/home.ts`
Note: group is "Applied AI", not "AI Engineering" (evidence boundary — see SPEC §18.1). The old speculative item list is obsolete — kept only in a collapsed historical note in SPEC §18, do not implement it. Since ADR-017, Agent Orchestration / LangGraph / AI Observability / FastAPI are rendered (DataLab OS evidence); since ADR-019, AI Evaluation (Empório evidence). RAG, PySpark, CI/CD are still unsupported (Empório's BM25/embeddings runs are retrieval experiments, not RAG). No Header nav item was added for this section.

## Writing

**Status: DEFERRED, not implemented (M1-08)** — no genuine published articles exist yet; do not manufacture content to fill this section. No `#writing` anchor, no nav item, no `/writing` route exist in the codebase.
Read: SPEC §17 (Research vs Writing), SPEC §19 (Writing — deferral rationale + future reference copy), WIREFRAME §28 (deferral note, points back to SPEC §19 for the original layout design)
Likely code when restored: `src/components/sections/Writing.tsx` (not created yet) — a Home section, not necessarily a route; re-plan before implementing.

## Contact

Read: SPEC §20 (07 / Contact — renumbered M1-08, security-updated same day by ADR-015), WIREFRAME §30 (07 / Contact — desktop/mobile form layout incl. Turnstile widget placement)
Code: `src/components/sections/Contact.tsx` (Server Component), `src/components/forms/ContactForm.tsx` (the one Client Component — also renders the Turnstile widget), `src/app/api/contact/route.ts` (Route Handler — validate → honeypot → Turnstile → independent Supabase/quota+Resend channels), `src/lib/contact/validate.ts`, `src/lib/contact/turnstile.ts`, `src/lib/contact/quota.ts`, `src/lib/supabase/admin.ts`, `supabase/migrations/20260902_create_contact_messages.sql` + `supabase/migrations/20260903_add_contact_email_daily_quota.sql` (apply both, in that order), `src/content/home.ts` (`contact` block)
Note: backend architecture is `docs/DECISIONS.md` **ADR-015** (not ADR-014, which it supersedes — ADR-014 used a different Supabase key env var name and had no Turnstile/quota) — read it before changing the route handler's failure-handling logic. Env var is `SUPABASE_SECRET_KEY`, not `SUPABASE_SERVICE_ROLE_KEY`. Setup/credentials: `docs/CONTACT_SETUP.md` (no secrets in that file — names only).

## Footer

Read: SPEC §21 (Footer), WIREFRAME §31 (Footer)
Likely code: `src/components/layout/Footer.tsx` (not created yet) — a later milestone, not M1-08.

## Internationalization (EN/PT)

Read: SPEC §39.1 (Internationalization / i18n), WIREFRAME §65 (Locale implementation note), `docs/ARCHITECTURE.md` (Routing)
Code: `src/lib/i18n.ts`, `src/content/*`, `src/app/[locale]/`, `src/app/page.tsx`

## Styling / design tokens

Read: SPEC §23-27 (Color System, Typography, Type Scale, Layout System, Spacing), SPEC §28 (Borders/radius/shadow)
WIREFRAME §3-6 for global desktop frame/grid/vertical rhythm
Code: `src/app/globals.css`

## Motion / animation

Read: SPEC §35 (Motion), WIREFRAME §38 (Section entrance motion), WIREFRAME §52 (Animation QA)
Note: ADR-008 restricts unnecessary animation — check that ADR before adding any.

## Accessibility

Read: SPEC §37 (Accessibility), WIREFRAME §40 (Focus order)
Applies across all components — check on every UI task, not just a dedicated a11y task.

## Responsive behavior / breakpoints

Read: SPEC §36 (Responsive Behavior), WIREFRAME §33-35 (Tablet/Mobile wireframes), WIREFRAME §43-45 (content density/constraints/page length), WIREFRAME §49-54 (QA checklists, what's visible without scrolling at 1440x900 and 390x844)

## Home implementation order / component tree (if working on Home holistically)

Read: WIREFRAME §47 (Home implementation component tree), WIREFRAME §48 (Suggested implementation order), WIREFRAME §58 (First build acceptance criteria)

## Next.js framework behavior

1. `AGENTS.md` (root) first — Next.js 16 breaking-changes notice.
2. `node_modules/next/dist/docs/` for authoritative local docs.
3. Only use external web research if (1) and (2) cannot resolve the question, or the question concerns something outside Next.js itself (e.g. a browser API, a general web standard).

## Task/state files (always read first, not looked up here)

`docs/tasks/CURRENT_TASK.md` -> `.claude/state/progress.md` -> this map -> only the specific sections above.
