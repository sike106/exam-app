(async function initAuth() {
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');
  const guestBtn = document.getElementById('guestBtn');

  if (signupForm) {
    signupForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(signupForm));
      const res = await window.AppAPI.api('/auth/signup', { method: 'POST', body: JSON.stringify(data) });
      window.AppAPI.setToken(res.token);
      location.href = '/dashboard.html';
    });
  }

  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(loginForm));
      const guestData = JSON.parse(localStorage.getItem('guestData') || '{}');
      const res = await window.AppAPI.api('/auth/login', { method: 'POST', body: JSON.stringify({ ...data, guestData }) });
      window.AppAPI.setToken(res.token);
      location.href = res.redirectTo;
    });
  }

  if (guestBtn) {
    guestBtn.addEventListener('click', async (e) => {
      e.preventDefault();
      const res = await window.AppAPI.api('/auth/guest', { method: 'POST' });
      window.AppAPI.setToken(res.token);
      location.href = res.redirectTo;
    });
  }
}());
