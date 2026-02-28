const bcrypt = require('bcryptjs');
const UserModel = require('../models/User.model');
const ProgressModel = require('../models/Progress.model');
const AIHistoryModel = require('../models/AIHistory.model');
const { signToken } = require('../config/auth');

async function signup(req, res) {
  const { email, password, role = 'student' } = req.body;
  if (!email || !password) return res.status(400).json({ message: 'Email and password required' });
  if (UserModel.findByEmail(email)) return res.status(409).json({ message: 'User already exists' });

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = UserModel.create({ email, password: hashedPassword, role });
  return res.json({ token: signToken({ id: user.id, role: user.role }), user });
}

async function login(req, res) {
  const { email, password, guestData = {} } = req.body;
  const user = UserModel.findByEmail(email);
  if (!user) return res.status(404).json({ message: 'User not found' });

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(401).json({ message: 'Incorrect password' });

  if (guestData.progress) ProgressModel.upsert(user.id, guestData.progress);
  if (Array.isArray(guestData.aiHistory)) {
    guestData.aiHistory.forEach((h) => AIHistoryModel.add({ userId: user.id, ...h }));
  }

  return res.json({
    token: signToken({ id: user.id, role: user.role }),
    user,
    redirectTo: user.role === 'teacher' ? '/teacher-dashboard.html' : user.role === 'admin' ? '/admin.html' : '/dashboard.html',
  });
}

function guestLogin(req, res) {
  return res.json({ mode: 'guest', token: signToken({ id: 'guest', role: 'guest' }), redirectTo: '/dashboard.html' });
}

module.exports = { signup, login, guestLogin };
