const express = require('express');
const authMiddleware = require('../middleware/auth.middleware');
const rateLimitMiddleware = require('../middleware/rateLimit.middleware');
const { askTutor, history } = require('../controllers/ai.controller');

const router = express.Router();

router.post('/ask', authMiddleware, rateLimitMiddleware(20, 60000), askTutor);
router.get('/history', authMiddleware, history);

module.exports = router;
