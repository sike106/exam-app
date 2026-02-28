async function geminiExplain(prompt, mode) {
  return `[Gemini:${mode}] ${prompt}\n\nStructured JEE-first solution with trap analysis and speed methods.`;
}

module.exports = { geminiExplain };
