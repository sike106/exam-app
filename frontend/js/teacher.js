const uploadQuestionBtn = document.getElementById('uploadQuestion');
const fetchWeaknessBtn = document.getElementById('fetchWeakness');

if (uploadQuestionBtn) {
  uploadQuestionBtn.addEventListener('click', async () => {
    const payload = {
      subject: document.getElementById('qSubject').value,
      chapter: document.getElementById('qChapter').value,
      body: document.getElementById('qBody').value,
      difficulty: 'medium',
    };
    const res = await window.AppAPI.api('/teacher/questions', { method: 'POST', body: JSON.stringify(payload) });
    document.getElementById('uploadStatus').textContent = `Uploaded question ${res.id}`;
  });
}

if (fetchWeaknessBtn) {
  fetchWeaknessBtn.addEventListener('click', async () => {
    const studentId = document.getElementById('studentId').value;
    const res = await window.AppAPI.api(`/teacher/students/${studentId}/weakness`);
    document.getElementById('weaknessOutput').textContent = JSON.stringify(res, null, 2);
  });
}
