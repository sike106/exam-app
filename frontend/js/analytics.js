(async function loadAnalytics() {
  const rank = document.getElementById('rankPrediction');
  if (!rank) return;
  const res = await window.AppAPI.api('/analytics');
  rank.textContent = res.rankPrediction;
  document.getElementById('weakChapters').innerHTML = res.weakChapters.map((w) => `<li>${w.chapter}: ${w.score}%</li>`).join('');
}());
