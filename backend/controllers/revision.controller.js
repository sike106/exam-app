const { generateTutorReply } = require('../services/aiRouter.service');

async function generateRevision(req, res) {
  const { subject, chapter, examType = 'JEE Main', mode = 'exam' } = req.body;
  if (!subject || !chapter) return res.status(400).json({ message: 'Subject and chapter required' });

  const prompt = `Create faculty-grade revision notes for ${subject} - ${chapter} (${examType}). Include chapter overview, key concepts, formulas in LaTeX, PYQ patterns, common mistakes, and quick checklist.`;
  const result = await generateTutorReply({ prompt, mode, context: {} });

  return res.json({ notes: result.answer, provider: result.provider });
}

module.exports = { generateRevision };
