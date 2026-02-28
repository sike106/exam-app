const submitMockBtn = document.getElementById('submitMock');
if (submitMockBtn) {
  submitMockBtn.addEventListener('click', async () => {
    const payload = {
      type: document.getElementById('testType').value,
      score: Number(document.getElementById('score').value || 0),
      attemptedAt: new Date().toISOString(),
    };
    const res = await window.AppAPI.api('/mock/submit', { method: 'POST', body: JSON.stringify(payload) });
    document.getElementById('mockStatus').textContent = `Submitted: ${res.type} | Score: ${res.score}`;
  });
}
