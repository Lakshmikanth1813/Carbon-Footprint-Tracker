const express = require('express');
const router = express.Router();
const { getAchievements } = require('../controllers/achievementController');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/', authMiddleware, getAchievements);

module.exports = router;
