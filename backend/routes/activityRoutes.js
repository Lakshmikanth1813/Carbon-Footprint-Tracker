const express = require('express');
const router = express.Router();
const { createActivity, getActivities } = require('../controllers/activityController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/', authMiddleware, createActivity);
router.get('/', authMiddleware, getActivities);

module.exports = router;
