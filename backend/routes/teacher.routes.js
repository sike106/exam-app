const express = require('express');
const authMiddleware = require('../middleware/auth.middleware');
const roleMiddleware = require('../middleware/role.middleware');
const { uploadQuestion, getStudentWeakness } = require('../controllers/teacher.controller');

const router = express.Router();

router.post('/questions', authMiddleware, roleMiddleware('teacher', 'admin'), uploadQuestion);
router.get('/students/:studentId/weakness', authMiddleware, roleMiddleware('teacher', 'admin'), getStudentWeakness);

module.exports = router;
