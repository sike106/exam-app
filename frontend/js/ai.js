const askBtn = document.getElementById('askBtn');
if (askBtn) {
  askBtn.addEventListener('click', async () => {
    const prompt = document.getElementById('prompt').value.trim();
    const mode = document.getElementById('mode').value;
    const res = await window.AppAPI.api('/ai/ask', { method: 'POST', body: JSON.stringify({ prompt, mode }) });
    document.getElementById('answer').textContent = `${res.answer}\n\nProvider: ${res.provider}`;
    if (window.MathJax?.typesetPromise) window.MathJax.typesetPromise();
  });
}
