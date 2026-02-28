async function deepseekExplain(prompt, mode) {
  return `[DeepSeek:${mode}] ${prompt.slice(0, 240)}\nMedium-depth conceptual reconstruction delivered.`;
}

module.exports = { deepseekExplain };
