# Performance metrics

What the metrics dashboard shows, how each number is computed, and the caveats. Code:
`shared/utils/metricsCalculations.ts`. Both backends call it: `SessionController.getMetrics` and
`getSession` on the server, and `getMetrics` in `shared/localBackend/localBackend.ts` in local
mode. `backend/src/utils/localBackendParity.test.ts` keeps the two backends in step.

All positions are in **cm on the face**, with the centre at (0, 0). Each arrow is the point
the user tapped, which marks the centre of the arrow.

## 1. Score metrics (scores only)

| Metric | Definition | Where |
|---|---|---|
| Total | Sum of the arrow scores | `sessions.total_score` |
| Average per arrow | total ÷ arrows | `calculateSessionSummary` |
| 10 count / 10 rate | Arrows scoring 10, X included; rate = 10s ÷ arrows | `ten_count`, `tenRate` |
| X count / X rate | Arrows in the X (inner 10) ring | `x_count`, `xRate` |

- **10s and Xs:** WA breaks ties on 10s first, then Xs (`archery-reference.md` §4).
  Report both.
- **Dashboard scope:** the summary covers the selected time range: the last 10 complete
  sessions by default, or N sessions, or N days.

**Caveats**
- Filters don't reach the summary. The bow, distance and face filters select *ends*, but the
  summary uses whole-session totals. A session that mixes faces or distances leaks into a
  filtered view (backlog #1).
- Incomplete sessions are never counted. A reload in the middle of a session leaves it
  incomplete for good (`docs/LOCAL_MODE.md`).
- Line cutters score low (`archery-reference.md` §3.2), and compound scoring ignores the
  inner 10 (§3.4).

## 2. Grouping metrics (needs positions)

Given n arrows at (xᵢ, yᵢ):

```
centroid      x̄ = Σxᵢ / n,  ȳ = Σyᵢ / n
radius        rᵢ = √((xᵢ − x̄)² + (yᵢ − ȳ)²)
MR            = Σrᵢ / n                         mean radius
CEP           = 0.9394 × MR                     estimated median radius
radial RMS    = √(Σrᵢ² / n)                     shown as "Radial Std Dev"
ES            = max distance between any two arrows
```

**Centroid (group centre)**
- Where the group is.
- The offset of the centroid from the face centre is what you correct with the sight. It's
  computed but not shown yet (backlog #2).

**Mean radius (MR)**
- The average distance of the arrows from the centroid.
- It measures how tight the group is, regardless of where the group sits on the face.
- It uses every arrow, so it's more stable than ES.
- It is **not** resistant to outliers: it's a mean, and one flier moves it. The median
  radius is the robust alternative.

**Circular error probable (CEP)**
- The **radius** (not the diameter) of the circle, centred on the group, that holds half the
  arrows.
- The app estimates it as 0.9394 × MR, which holds when the impacts follow a circular normal
  distribution with per-axis standard deviation σ:
  - CEP = σ√(2 ln 2) ≈ 1.1774σ (the median radius)
  - MR = σ√(π/2) ≈ 1.2533σ
  - so CEP/MR = √(4 ln 2 / π) ≈ 0.9394, which is `CEP_TO_MEAN_RADIUS` in the code.
- CEP is about 6% *smaller* than MR. "CEP ≈ 1.18 × MR" is wrong: 1.18 is CEP/σ.
- The plain median of the rᵢ is a direct, distribution-free alternative.

**Radial RMS ("Radial Std Dev" in the UI)**
- The root mean square of the radii.
- For a circular normal group it's σ√2 ≈ 1.414σ, so it's always ≥ MR.
- It is *not* the standard deviation of the radii, √(Σ(rᵢ − MR)² / n). The two are often
  confused.

**Extreme spread (ES)**
- The largest distance between any two arrows.
- It's easy to measure by hand, but it ignores every other arrow and grows as you add arrows.
- Use it to spot fliers, not to compare groups.

**Assessment label:** `assessGrouping` labels MR on a 40 cm face as excellent ≤ 3 cm,
good ≤ 5 cm, fair ≤ 8 cm, scaled by face diameter ÷ 40.
- These thresholds are made up. They ignore distance and bow, so treat them as soft labels.
- Needs at least 3 arrows.

**Caveats**
- **Faces and distances are mixed.** A session's grouping uses all its arrows (after
  filters), even when ends were shot on different faces or at different distances. The
  assessment uses the first end's face. Positions in cm are only comparable on the same
  face and distance. Group per (face, distance) instead (backlog #1).
- **Drift between ends.** A session-wide group includes sight changes and drift, so it
  answers "how spread out was everything" rather than "how tight is my group". A per-end or
  rolling group plus the centroid offset is more useful (backlog #2).
- **Misses.** A miss is a tap just outside the face. Its position isn't real, so it distorts
  MR, CEP and ES. Exclude misses from grouping and report a miss rate instead.
- **Small samples.** The centroid comes from the same arrows, so MR from n arrows is biased
  low by about √((n−1)/n): about 18% at n = 3 and 9% at n = 6. With fewer than about 6
  arrows, any grouping number is noise. Show n.
- **Comparing distances.** MR ÷ distance (for example mm per m) makes 18 m and 70 m groups
  comparable (backlog #7).

## 3. Consistency

**Session consistency chart** (`ConsistencyChart.tsx`)
- Plots the average per arrow of each session over time.
- It shows the trend, not the spread.
- It uses the session average, so the filters don't apply to it either.

**End statistics** (`calculateEndStats`, returned by `GET /api/sessions/:id` as `endStats`)

```
mean end score   s̄ = Σsᵢ / n
end SD           σ = √(Σ(sᵢ − s̄)² / n)        population SD
CV               = σ / s̄ × 100%
min, max
```

- No screen reads `endStats` yet (backlog #3).
- End SD only means something when all ends have the same number of arrows. A partial last
  end inflates it, so drop partial ends before computing it.
- Comparisons also need the same face and distance.
- Published "elite ≤ 5 points" style benchmarks don't say which end size, face or distance
  they apply to, so don't use them.

**Worth adding** (score-only, cheap)
- First half vs second half (fatigue and warm-up).
- Average by arrow position within the end.
- Ring histogram.
- Miss rate.

## 4. What each metric needs

| Data | Metrics |
|---|---|
| Arrow scores | Total, averages, 10/X counts, ring histogram, end SD/CV, miss rate |
| Arrow positions (cm) + face | Centroid, MR, CEP, radial RMS, ES |
| + distance | Angular MR (mm/m), sight-correction hints |
| Several sessions | Trends, personal bests, rolling averages |
| Tags (practice/competition, setup) | Practice vs competition, tuning A/B (backlog #9, #10) |
