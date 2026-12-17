# Project evidence

Audit trail for every number shown on the project pages (`src/content/projects.ts`). Update the
number and this file together. Checked 2026-12-16 against the sources below. Nothing private or
confidential is recorded here.

Evidence types used on the site:

| Label | Meaning |
|---|---|
| Observed | Measured on real runs of the system as built |
| Internal benchmark | Controlled comparison designed and run by me; not an industry benchmark |
| Held-out / out-of-time | Data kept aside until the configuration was frozen, evaluated once |
| Synthetic data | Generated data with known ground truth |
| Integration check | A pass/fail test of behavior — not a measure of quality or accuracy |

## Publication status (ADR-023, 2026-12-16)

The tables below keep all verified evidence. Since ADR-023, only part of it is shown on the site:

| Project | Published on the site | Verified, not published (low editorial value) | Not yet evaluated (future work) |
|---|---|---|---|
| DataLab OS | No numbers. "How I evaluated it" describes the checks qualitatively (oracle, adversarial reviewer tests, browser and MCP integration checks) | 27 adversarial rejections, 15,547 synthetic orders, leaky-dataset demo, 27/27 MCP checks, test counts | Answer accuracy on open questions, reviewer detection rate, cost per correct task |
| Empório | 28/30 vs 24/30 vs 25/30, 9/10 reserved, −71% eval-run cost, dev-runs table | — | Accuracy on new cases, cost per resolved conversation |
| AI Closer | No numbers; qualitative status in the status line and evaluation text | Internal synthetic numbers (see below) | Signal-detection precision, recommendation relevance, latency to a useful suggestion |
| Procurement | Coverage 79.9% → 100%, −34% MAE log (same sample), +1.8% out-of-time 2026, 5.8M records, model table | Flag rate, tuning gain, known vs unseen error, CATMAT null rate | Quality of the review prioritization for a human decision |

The Home project rows carry no evidence line since ADR-023.

## DataLab OS — public repo `mori-mkm/datalab-os` (main @ `71fc454`, v0.7)

| Claim on site | Value | Source | Type / caveat |
|---|---|---|---|
| Broken answers rejected | 27 | `tests/test_semantic_review.py` `ADVERSARIAL` list (27 cases, each asserted rejected by a named check); spec in `docs/analytics/SEMANTICS.md` §4 | Adversarial tests. Known error types only. |
| Orders / customers / products / months | 15,547 / 800 / 40 / 23 | README "Business analytics" | Synthetic data |
| Leaky dataset rejected, clean approved | qualitative | README "Multi-agent data science"; `VERIFICATION.md` V10 | Included demo |
| MCP protocol checks | 27/27 | README "Verified behavior" (v0.7) | Integration check |
| Backend tests / gateway browser / workspace browser | 1,032 / 17/17 / 52/52 | README "Verified behavior" | Integration checks — not published since ADR-023 |

Not published: the LLM intent-parsing evaluation (`scripts/llm_intent_eval.py`, L01) is recorded as PARTIAL in `tasks/ANALYTICS-005.md`.

## Empório AI Assistant — public repo `mori-mkm/emporio-ai-assistant` (README pushed 2026-11-04)

| Claim on site | Value | Source | Type / caveat |
|---|---|---|---|
| Full manual vs BM25 vs embeddings | 28/30 vs 24/30 vs 25/30 (BM25: 1 critical) | README results table, "revision 2", cache off, one run each | Internal benchmark, 30 hand-reviewed dev scenarios |
| Final config, two runs | 27/30 and 28/30, 0 critical | README results table | Internal benchmark |
| Reserved validation | 9/10, 0 critical; 10 cases, 21 turns, US$0.0144, 94 s | README "Reserved validation" | Held-out, run once. Cases written by the AI coding assistant after selection; same grader → not blind or independent |
| Cache cost reduction | −71% (US$0.1074 → US$0.0304 / 0.0311 per 30-scenario run) | README results table + text ("about 71%") | Observed. Only when calls arrive within 5 min |
| 4 read-only tools, max 4 model calls/turn, ~8k-token manual | — | README architecture; `PROJECT_CONTENT.md` §94.3 | Design facts |

Context to keep: fictional store, not deployed, not client work, no RAG in the final design (`PROJECT_CONTENT.md` §94.5).

## AI Closer — private, collaborative

No metric is published. Status statements on the site (core live path implemented; one end-to-end run in a real Google Meet **test** call between team accounts, no customer data; hermetic tests; synthetic golden sets; real-call evaluation pending authorization) come from the project's own current-state document, read 2026-12-16.

Internal synthetic numbers exist (latency on a synthetic benchmark, precision on a small synthetic probe, test counts). They are **not published**: private collaborative project, synthetic only, and no authorization to share. Publish only with the team's explicit approval and with their context.

## Procurement Intelligence — public repo `mori-mkm/procurement-intelligence` (main @ `9173a66`)

| Claim on site | Value | Source | Type / caveat |
|---|---|---|---|
| Coverage | 79.9% → 100% | `data/model_validation/median_baseline_validation_2025_metrics.json` (`pct_cobertura` 79.91; 45,912 of 57,452) | Validation set 2025 |
| Same-sample MAE (log) | 1.65 → 1.09 (−33.8%) | `model_comparison_same_sample_2025.json`; ADR-0016 | Validation 2025 |
| Bootstrap | 5,000 resamples, clustered by item; LightGBM vs baseline CI [+0.28, +0.95] | `bootstrap_model_selection_2025.json`; ADR-0016 | — |
| MedAPE same sample | 78% → 68% | `model_comparison_same_sample_2025.json` | Still high: estimates are rough |
| Model table (XGBoost 1.11, CatBoost 1.16, Ridge 1.29) | — | `model_comparison_same_sample_2025.json` | LightGBM ≈ XGBoost (CI includes 0) — never claim LightGBM is better |
| Tuning gain | 0.19%, inconclusive | `bootstrap_lightgbm_v0_vs_tuned_2025.json` | — |
| Out-of-time 2026 | MAE log 1.236 vs 1.214 (+1.8%) | `lightgbm_final_oot_2026_metrics.json`; `stability_drift_2026_summary.json` | Test set, evaluated once. Models trained on different windows — stability, not pure drift |
| Known vs unseen 2026 | 1.12 vs 1.67 | `lightgbm_final_oot_2026_metrics.json` | — |
| Flag rate | 5.0% (2025) / 4.8% (2026) | `anomaly_calibration_2025_2026_summary.json` | Threshold = p95 calibrated on 2025 |
| Records / items / suppliers | 5,788,938 / 366,368 / 192,266 | README "Escala dos dados processados" | Pipeline ~6–7 min, 3 years |
| CATMAT null rate | 52–81% | README decisions table (ADR-0006) | — |

Discrepancy to know about: the README's "Resultados" section says ML and baseline MedAPE are "tied" (~74–78% vs ~78%). That compares different samples. ADR-0016's same-sample comparison (published on the site) shows a real log-error reduction and a smaller MedAPE gain. The site states both points.

Not published: potential-savings totals (R$ figures in `savings_*_summary.json`). They are prioritization indicators, not confirmed savings, and would read as results.

## Home — professional results

Career metrics (Contmatic, Rocketseat, BIP, Banco BV) come from the Master Resume; definitions and limits are in `docs/planning/PROJECT_CONTENT.md` §95.1. Employee Attrition's 74% recall comes from the `HR-Predict` repo (unchanged from earlier portfolio versions).
