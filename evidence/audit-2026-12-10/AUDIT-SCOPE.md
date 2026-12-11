# AUDIT SCOPE — 2026-12-10

## In scope
mp-app/backend/, mp-app/studio/, mp-app/client/, mp-app/shared/, mp-app/tests/,
mp-app/deploy/, mp-app/infra/, .github/workflows/, scripts/, tools/, docs/

## Out of scope
node_modules/, .venv/, mp.db (binary data — schema only, Phase 5), generated build output.

## Commit
`89f9da7a3231c235492effebda1d423063e90d02`  (dirty files at start: 60)

## Domain weights (§9.1)
| domain | weight |
|---|---|
| security | 0.30 |
| correctness | 0.20 |
| data | 0.15 |
| quality | 0.15 |
| performance | 0.10 |
| ux | 0.05 |
| compliance | 0.05 |

## Release gates (§10)
| gate | condition | effect |
|---|---|---|
| G1 | any verified critical finding open | blocks-release |
| G2 | any verified high security finding | blocks-release |
| G3 | overall < 85 | blocks-release |
| G4 | any scored domain < 70 | warns |
| G5 | overall drop > 3.0 vs previous run | warns |
| G6 | any needs-human-review finding | human sign-off |
| G7 | precision < 0.90 or recall < 0.80 or kappa < 0.70 | UNRELIABLE, blocks-release |

## Methodology limitation
No operator LLM endpoint is configured, so the seven domain agents run as
deterministic tool pipelines inside this process (§4.1 Option A/B unavailable).
Checks are recorded as NOT_RUN when their tool is unavailable; the report is
marked PARTIAL.
