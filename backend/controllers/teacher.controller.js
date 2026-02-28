const QuestionModel = require('../models/Question.model');
const ProgressModel = require('../models/Progress.model');

function uploadQuestion(req, res) {
  const record = QuestionModel.create({ ...req.body, createdBy: req.user.id });
  return res.json(record);
}

function getStudentWeakness(req, res) {
  const { studentId } = req.params;
  const progress = ProgressModel.findByUserId(studentId) || {};
  return res.json({
    studentId,
    weakChapters: Object.entries(progress.chapterAccuracy || {}).sort((a, b) => a[1] - b[1]).slice(0, 5),
  });
}

module.exports = { uploadQuestion, getStudentWeakness };
