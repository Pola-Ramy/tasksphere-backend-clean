const express = require('express');
const router = express.Router();
const controller = require('../controllers/project.controller');
const validate = require('../middleware/validate.middleware');
const { createProjectSchema, updateProjectSchema } = require('../validation/project.validation');
const {protect, authorize} = require('../middleware/auth.middleware');

// protect all routes
router.use(protect);

// admin only routes
router.post('/', authorize('admin'), validate(createProjectSchema), controller.createProject);
router.put('/:id', authorize('admin'), validate(updateProjectSchema), controller.updateProject);
router.delete('/:id', authorize('admin'), controller.deleteProject);

// accessible to all authenticated users
router.get('/', controller.getAllProjects);
router.get('/:id', controller.getProjectById);



module.exports = router;
