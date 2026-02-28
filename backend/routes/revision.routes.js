const express = require('express');
const authMiddleware = require('../middleware/auth.middleware');
const { generateRevision } = require('../controllers/revision.controller');

const router = express.Router();

router.post('/generate', authMiddleware, generateRevision);

module.exports = router;
