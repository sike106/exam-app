const generateBtn = document.getElementById('generateRevision');
if (generateBtn) {
  generateBtn.addEventListener('click', async () => {
    const payload = {
      subject: document.getElementById('subject').value,
      chapter: document.getElementById('chapter').value,
      examType: document.getElementById('examType').value,
      mode: 'exam',
    };
    const res = await window.AppAPI.api('/revision/generate', { method: 'POST', body: JSON.stringify(payload) });
    document.getElementById('revisionOutput').textContent = res.notes;
    if (window.MathJax?.typesetPromise) window.MathJax.typesetPromise();
  });
}
