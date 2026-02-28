async function groqExplain(prompt, mode) {
  return `[Groq:${mode}] ${prompt.slice(0, 180)}\nShort-form exam correction delivered.`;
}

module.exports = { groqExplain };
