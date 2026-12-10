export function calcXP(attempt, usedHint = false, streak = 0, simplified = true) {
  const base = attempt === 1 ? 10 : usedHint ? 5 : 7;
  const streakBonus = streak >= 5 ? 5 : 0;
  const simplifyBonus = simplified ? 2 : 0;
  return base + streakBonus + simplifyBonus;
}

export function calcStars(correct) {
  if (correct === null || correct === undefined) return 0;
  if (correct >= 9) return 3;
  if (correct >= 7) return 2;
  if (correct >= 6) return 1; // unlock gate >= 6/10
  return 0;
}

export const canUnlockWorld = (score) => score !== null && score !== undefined && score >= 6;

export const calcTotalStars = (scores) =>
  scores.reduce((sum, s) => sum + (s !== null && s !== undefined ? calcStars(s) : 0), 0);

export const hasBonusCase = (score) => calcStars(score ?? 0) === 3;

export function getDetectiveRank(xp) {
  if (xp >= 900) return 'Master Probability Profiler';
  if (xp >= 600) return 'Senior Chance Analyst';
  if (xp >= 350) return 'Lead Case Investigator';
  if (xp >= 150) return 'Junior Chance Detective';
  return 'Rookie Sleuth';
}

