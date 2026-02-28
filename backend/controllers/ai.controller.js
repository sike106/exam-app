const AIHistoryModel = require('../models/AIHistory.model');
const ProgressModel = require('../models/Progress.model');
const { generateTutorReply } = require('../services/aiRouter.service');

async function askTutor(req, res) {
  const { prompt, mode = 'exam' } = req.body;
  if (!prompt) return res.status(400).json({ message: 'Prompt required' });
  const progress = ProgressModel.findByUserId(req.user.id) || {};
  const previousWeakness = Object.entries(progress.chapterAccuracy || {}).sort((a, b) => a[1] - b[1])[0]?.[0];

  const result = await generateTutorReply({ prompt, mode, context: { previousWeakness } });
  const entry = AIHistoryModel.add({ userId: req.user.id, mode, prompt, response: result.answer, provider: result.provider });

  return res.json({ ...result, historyId: entry.id });
}

function history(req, res) {
  return res.json(AIHistoryModel.listByUser(req.user.id));
}

module.exports = { askTutor, history };
