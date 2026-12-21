export function pointsForScore(scored, conceded) {
  if (scored > conceded) return 3;
  return scored === conceded ? 1 : 0;
}

export function totalPoints(fixtures) {
  return fixtures.reduce((sum, { scored, conceded }) =>
    sum + pointsForScore(scored, conceded), 0);
}

export const sampleFixtures = [
  { scored: 2, conceded: 1 },
  { scored: 0, conceded: 0 },
];
