const express = require('express');
const authMiddleware = require('../middleware/auth.middleware');
const { saveProgress, getAnalytics } = require('../controllers/analytics.controller');

const router = express.Router();

router.post('/progress', authMiddleware, saveProgress);
router.get('/', authMiddleware, getAnalytics);

module.exports = router;
