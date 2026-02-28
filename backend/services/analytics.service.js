function computeRankPrediction({ avgMockScore = 0, accuracy = 0, attemptRate = 0, avgTimeEfficiency = 0 }) {
  const performanceIndex = (avgMockScore * 0.45) + (accuracy * 0.25) + (attemptRate * 0.15) + (avgTimeEfficiency * 0.15);
  const bestRank = Math.max(500, Math.round(20000 - performanceIndex * 120));
  const worstRank = bestRank + 4000;
  return `${bestRank.toLocaleString()} - ${worstRank.toLocaleString()}`;
}

function chapterWeakness(progress = {}) {
  const chapterScores = progress.chapterAccuracy || {};
  return Object.entries(chapterScores)
    .sort((a, b) => a[1] - b[1])
    .slice(0, 5)
    .map(([chapter, score]) => ({ chapter, score }));
}

module.exports = { computeRankPrediction, chapterWeakness };
