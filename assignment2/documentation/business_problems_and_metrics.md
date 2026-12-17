# Business Problems, Stakeholders and Metrics

## BP1 — Driver Championship Momentum

**Business question:** Which drivers gained the most championship points after the season midpoint, and which drivers improved their championship position by the final round?

**Stakeholders:** Driver management, team sporting directors, performance analysts and competition analysts.

**Decision use:** Support season reviews and identify drivers whose championship trajectory strengthened or weakened in the second half.

**Population and unit:** Driver-season combinations with standings snapshots at both the exact midpoint round and final round.

**Fields:** `year`, `round`, `driverId`, `points`, `positionNumber` from `driver_standings`.

**Metrics**
- Midpoint round = ceiling of (final round number ÷ 2).
- Second-half points = final cumulative points − midpoint cumulative points.
- Position improvement = midpoint position − final position. Positive means the driver moved up the standings because a lower position number is better.

**Queries**
- Q1 ranks drivers by points added after the midpoint.
- Q2 ranks drivers by championship position improvement, with second-half points as a supporting measure.

## BP2 — Constructor Seasonal Performance Shift

**Business question:** Which constructors strengthened or weakened their championship position after the midpoint of a season?

**Stakeholders:** Team principals, technical directors, strategy departments, sponsors and commercial planning teams.

**Decision use:** Support season-end reviews and identify teams whose relative championship position changed in the latter half of the calendar.

**Population and unit:** Constructor-season combinations with standings snapshots at both comparison rounds.

**Fields:** `year`, `round`, `constructorId`, `points`, `positionNumber` from `constructor_standings`.

**Metrics**
- Second-half points = final cumulative constructor points − midpoint cumulative points.
- Points change percentage = second-half points ÷ midpoint cumulative points × 100, where midpoint points are greater than zero.
- Position improvement = midpoint position − final position.

**Query**
- Q1 compares constructor cumulative points and position at mid-season and season end, and ranks constructors by points added after the midpoint.

## Midpoint convention
The midpoint round is `ceil(maximum season round / 2)`. For a 22-round season, round 11 is the comparison point. The final round is the maximum round recorded for that season.

## Assumptions and limitations
1. The standings collections store cumulative championship totals after each round.
2. Only entities with snapshots at both the exact midpoint and final round are compared.
3. Drivers who enter after the midpoint may be excluded; their missing midpoint snapshot is not treated as zero.
4. Points systems and sprint formats can vary by season; comparisons are strongest within a season.
5. Constructor IDs are not merged across historical rebrands.
6. Position movement is descriptive and does not establish why performance changed.
7. The 2026 season should only be described as final if the supplied data contains its completed final-round standings snapshot.
