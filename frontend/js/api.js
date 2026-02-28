const API_BASE = '/api';

function token() { return localStorage.getItem('token'); }
function setToken(v) { localStorage.setItem('token', v); }

async function api(path, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  if (token()) headers.Authorization = `Bearer ${token()}`;
  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  if (!res.ok) throw new Error((await res.json()).message || 'Request failed');
  return res.json();
}

window.AppAPI = { api, setToken };
