const KEY = "bestScore";

export function getBestScore(): number {
  return Number(localStorage.getItem(KEY)) || 0;
}

export function saveBestScore(score: number): number  {
  const best = Math.max(score, getBestScore());
  localStorage.setItem(KEY, String(best));
  return best;
};