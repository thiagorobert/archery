# Archery reference

The target-archery rules AIrcherlog models or may model later, and how the app uses each one.
Rules follow World Archery (WA), the international federation. National bodies (USA Archery,
Archery GB, ...) follow WA for target archery unless noted.

**Sources**
- [WA] World Archery Rulebook, Book 3 "Target Archery": target faces, rounds, athletes'
  equipment, shooting, scoring and ties. <https://www.worldarchery.sport/rulebook>
- [NFAA] National Field Archery Association (US) constitution and by-laws, for the NFAA indoor
  round. <https://www.nfaausa.com>

Rules change between editions. Chapter and article numbers move. Check the current edition
before you build a feature on a rule. Lines marked **(verify)** weren't checked against the
current text.

## 1. Target faces

All WA target faces have 10 scoring zones of equal width, so each ring is 1/20 of the face
diameter. The X (inner 10) ring is half the diameter of the 10 ring. It's used for ties and,
in some divisions, as the 10 itself (§3.4). [WA]

| Face | Ring width | 10 ring Ø | X ring Ø | Typical use |
|---|---|---|---|---|
| 40 cm | 2 cm | 4 cm | 2 cm | Indoor 18 m (full face or vertical 3-spot) |
| 60 cm | 3 cm | 6 cm | 3 cm | Indoor 25 m (not in the app) |
| 80 cm | 4 cm | 8 cm | 4 cm | Outdoor 50 m and 30 m (1440 round), compound 720 round at 50 m (6-ring face) |
| 122 cm | 6.1 cm | 12.2 cm | 6.1 cm | Outdoor 90/70/60 m; recurve and barebow 720 rounds |

**Colours** (centre outwards): gold 10–9, red 8–7, light blue 6–5, black 4–3, white 2–1.
The black zones use a white dividing line between them; all other dividing lines are black. [WA]

**Reduced faces** [WA]
- **Vertical 3-spot (40 cm)**: three spots in a column, each showing only rings 6–10 (20 cm
  across). It's the usual indoor face for compound and the common choice for recurve.
  Each spot takes one arrow per end; an arrow outside the 6 ring is a miss (M).
- **80 cm 6-ring face**: rings 5–10 only (48 cm across). Used for the compound 720 round
  and optionally for the 80 cm distances of the 1440 round.

**In the app:** `archery-app/src/constants/targets.ts` defines full 40, 80 and 122 cm faces
with the geometry above. 3-spot, 6-ring and 60 cm faces aren't modelled (backlog #6).

## 2. Ends and time limits

[WA]
- **Outdoors:** 6 arrows per end, 4 minutes; or 3 arrows, 2 minutes.
- **Indoors:** 3 arrows per end, 2 minutes.
- **Matches:** 3 arrows per end/set, 2 minutes. In alternate shooting it's 20 s per arrow.

**In the app:** arrows per end aren't limited, and there's no timer. Rounds with a fixed end
size are in the backlog (#4).

## 3. Scoring

### 3.1 Ring values
An arrow scores the value of the zone its shaft is in: 10 (gold) to 1 (outer white).
A miss scores 0 and is recorded as M. The X ring counts as 10. [WA]

### 3.2 Line cutters
If the shaft touches the dividing line between two zones, or touches two colours, the arrow
scores the **higher** value. The arrow counts as touching if any part of the shaft touches the
line. The line belongs to the higher zone. [WA]

**In the app:** `calculateScore` (`archery-app/src/utils/scoring.ts`) scores the tap point.
The tap marks the centre of the arrow, so a shaft that cuts the line from outside scores the
lower value. To apply the rule, subtract the shaft radius (about 0.25–0.47 cm for target
arrows) from the distance before looking up the ring and the X. Not done yet (backlog #1).

### 3.3 Special cases
[WA]
- **Bounce-out:** the arrow hits the face and falls out. It scores the value of its mark if
  the mark can be identified (the athlete has to report it). Otherwise it scores 0.
- **Pass-through:** the arrow goes through the boss. It scores the value of the hole if it
  can be identified.
- **Robin Hood:** an arrow embedded in the nock of another scores the same as the arrow
  it hit.
- **Wrong spot:** on a 3-spot face, a second arrow in the same spot scores only the lower
  of the two; the other is a miss.

### 3.4 Compound inner 10
On indoor faces, compound archers score 10 only inside the inner 10 (X) ring: 2 cm on the
40 cm face. The rest of the gold scores 9. [WA]

Outdoor compound: WA has moved, or is moving, to the same rule on the 80 cm face. Check the
current Book 3 before implementing it. **(verify)**

**In the app:** compound is scored like recurve on every face, so compound totals are
inflated by up to 1 point per arrow in the outer 10. Fix together with the 3-spot faces
(backlog #6).

## 4. Ties

**Ranking ties (qualification rounds)** [WA]:
1. Total score.
2. Number of 10s (X counts as 10).
3. Number of Xs (inner 10s).
4. If still tied: for cuts into the elimination rounds, a shoot-off; otherwise a coin toss,
   or the archers are ranked equal.

**Match ties** [WA]
- Recurve and barebow sets at 5–5: a one-arrow shoot-off. The arrow closest to the centre wins.
- Compound matches tied on score: the same one-arrow shoot-off.

**NFAA rounds** use X count as the tie-break after score. [NFAA] Don't apply this order to WA
rounds. A "9-count" isn't a WA tie-break.

**In the app:** sessions store `ten_count` (10s including X) and `x_count`. That's enough
to rank WA-style.

## 5. Rounds

| Round | Arrows | Face and distance | Max |
|---|---|---|---|
| WA 18 m (indoor) | 60 (20 × 3) | 40 cm, or 40 cm vertical 3-spot | 600 |
| WA 25 m (indoor) | 60 (20 × 3) | 60 cm, or 60 cm 3-spot | 600 |
| WA 720, recurve | 72 (12 × 6) | 122 cm at 70 m | 720 |
| WA 720, compound | 72 (12 × 6) | 80 cm 6-ring at 50 m | 720 |
| WA 720, barebow | 72 (12 × 6) | 122 cm at 50 m | 720 |
| WA 1440 | 144: 36 at each of four distances | Men 90/70/50/30 m; women 70/60/50/30 m. 122 cm for the two longest, 80 cm for the two shortest | 1440 |
| Vegas 300 | 30 (10 × 3) | 40 cm Vegas 3-spot (triangle of 6–10 spots) at 18 m / 20 yd | 300 |
| NFAA 300 | 60 (12 × 5) | NFAA 5-spot (blue, 5–1 scoring) at 20 yd | 300 |

[WA], [NFAA]. Vegas: event rules, usually the Vegas Shoot's. **(verify)** the Vegas compound
scoring.

- The **720 round** is the standard outdoor qualification round (Olympic Games, world
  championships). It replaced the 1440 for those events. The 1440 is still shot at some
  tournaments and for records.
- **Matches** after qualification [WA]:
  - Recurve and barebow use the **set system**: sets of 3 arrows; 2 set points for a win,
    1 each for a tie; first to 6 set points wins; at most 5 sets.
  - Compound matches are **cumulative**: 5 ends of 3 arrows, maximum 150.

**In the app:** none of these rounds is a preset. A session is open-ended practice. The
default profile is 122 cm at 18 m (`shared/constants/archery.ts`), which nobody shoots.
40 cm at 18 m would be a better default.

## 6. Bow divisions

The app stores the bow type as a tag on each end. It doesn't change scoring yet (see §3.4).
Values: `compound`, `recurve`, `barebow`, `longbow`, `horse`, `yumi`.

**Recurve** (the Olympic division) [WA]
- Allowed: a non-magnifying sight without electronics; stabilisers and dampers; an arrow
  rest and plunger (pressure button); a clicker (draw check); finger tab or glove.
- Not allowed: release aids, magnifying sights, electronics.

**Compound** [WA]
- Allowed: a magnifying sight with a level; a peep sight; a release aid; stabilisers.
- Not allowed: electronic devices.
- Peak draw weight: at most 60 lb.
- Uses the inner 10 indoors (§3.4).

**Barebow** [WA]
- Allowed: an arrow rest and plunger; weights fixed to the riser. String walking and face
  walking are allowed.
- Not allowed: a sight; stabilisers; a clicker or draw check; marks on the bow that help
  aiming.
- Size rule: the unstrung bow, with everything attached, must pass through a 12.2 cm ring.
  No separate weight limit applies.
- Barebow has been a WA field division for decades. It has its own events in target
  archery (indoor and 720 at 50 m).

**Longbow and traditional**
- WA defines these divisions for field and 3D (Book 4), with rules on bow shape, arrows and
  fletching that differ between the two.
- National bodies have their own versions.
- Check the specific organisation's rules; the app treats them as tags.

**Horse bow and yumi:** not WA target divisions. They're tags for archers who shoot them.

**Draw weight:** beginners usually start at 15–25 lb on a recurve or barebow and move up as
their form allows.
