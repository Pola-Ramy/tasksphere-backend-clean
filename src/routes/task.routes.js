const express = require('express');
const router = express.Router();
const controller = require('../controllers/task.controller');
const validate = require('../middleware/validate.middleware');
const { createTaskSchema, updateTaskSchema } = require('../validation/task.validation');
const { protect, authorize } = require('../middleware/auth.middleware');

// protect all routes
router.use(protect);

// admin and user routes
router.post('/', authorize('admin', 'user'), validate(createTaskSchema), controller.createTask);
router.put('/:id', authorize('admin', 'user'), validate(updateTaskSchema), controller.updateTask);
router.delete('/:id', authorize('admin'), controller.deleteTask);

// accessible to all authenticated users
router.get('/', controller.getAllTasks);
router.get('/:id', controller.getTaskById);
router.get('/project/:projectId', controller.getTasksByProject);

module.exports = router;
