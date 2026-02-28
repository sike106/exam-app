const express = require('express');
const authMiddleware = require('../middleware/auth.middleware');
const { submitMock, listMocks } = require('../controllers/mock.controller');

const router = express.Router();

router.post('/submit', authMiddleware, submitMock);
router.get('/', authMiddleware, listMocks);

module.exports = router;
