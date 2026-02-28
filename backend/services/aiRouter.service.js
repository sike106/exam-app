const { groqExplain } = require('./groq.service');
const { deepseekExplain } = require('./deepseek.service');
const { geminiExplain } = require('./gemini.service');

function pickProvider(text) {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  if (words <= 150) return 'groq';
  if (words <= 200) return 'deepseek';
  return 'gemini';
}

async function generateTutorReply({ prompt, mode = 'exam', context = {} }) {
  const provider = pickProvider(prompt);
  const memoryNote = context.previousWeakness
    ? `You previously struggled in ${context.previousWeakness}.`
    : 'No major weakness trend yet.';

  const enrichedPrompt = `Mode:${mode}\n${memoryNote}\n${prompt}`;

  try {
    if (provider === 'groq') return { provider, answer: await groqExplain(enrichedPrompt, mode) };
    if (provider === 'deepseek') return { provider, answer: await deepseekExplain(enrichedPrompt, mode) };
    return { provider, answer: await geminiExplain(enrichedPrompt, mode) };
  } catch (error) {
    return { provider: 'gemini-fallback', answer: await geminiExplain(enrichedPrompt, mode) };
  }
}

module.exports = { pickProvider, generateTutorReply };
