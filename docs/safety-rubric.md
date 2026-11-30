# Safety rubric

Every method gets one safety score from 1 to 5. The same rule applies to all methods.

## The rule

- Score the worst plausible outcome, weighted by how often it happens.
- A rare but serious risk can lower the score. So can a mild problem that happens to most people.
- Every score needs a source (`safety.source`), and the method page explains it (`safety.reason`).
- If the evidence is unclear, pick the lower score.

## Scores

| Score | Meaning |
|---|---|
| 5 | Minimal risk. No supervision needed. |
| 4 | Mild side effects, which are common. |
| 3 | Notable side effects, or medical supervision advised. |
| 2 | Serious risks are possible. Supervision is required. |
| 1 | Serious risk, or unproven and potentially harmful. |

## Related rules

- Condition fits (`best`, `careful`, `avoid`) each cite a source. If the evidence is unclear, use `careful`, never `best`.
- Medication and surgery are never `best` for kids. They are `careful` with `minAge` 12 (medication) or 13 (surgery), otherwise `avoid`. The schema enforces this.
- No drug doses.
