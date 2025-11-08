const express = require('express');
const router = express.Router();
const controller = require('../controllers/report.controller');

router.get('/projects', controller.generateProjectReport);
router.get('/tasks', controller.generateTaskReport);
router.get('/team', controller.generateTeamReport);

module.exports = router;
