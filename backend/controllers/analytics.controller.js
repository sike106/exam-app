const ProgressModel = require('../models/Progress.model');
const MockTestModel = require('../models/MockTest.model');
const { computeRankPrediction, chapterWeakness } = require('../services/analytics.service');

function saveProgress(req, res) {
  const record = ProgressModel.upsert(req.user.id, req.body);
  return res.json(record);
}

function getAnalytics(req, res) {
  const progress = ProgressModel.findByUserId(req.user.id) || {};
  const mocks = MockTestModel.listByUser(req.user.id);
  const avgMockScore = mocks.length ? mocks.reduce((s, m) => s + (m.score || 0), 0) / mocks.length : 0;
  const prediction = computeRankPrediction({
    avgMockScore,
    accuracy: progress.accuracy || 0,
    attemptRate: progress.attemptRate || 0,
    avgTimeEfficiency: progress.avgTimeEfficiency || 0,
  });

  return res.json({
    progress,
    weakChapters: chapterWeakness(progress),
    rankPrediction: `Expected JEE Main rank range: ${prediction}`,
  });
}

module.exports = { saveProgress, getAnalytics };
