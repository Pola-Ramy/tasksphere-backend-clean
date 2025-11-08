const express = require('express');
const router = express.Router();
const controller = require('../controllers/teamMember.controller');
const validate = require('../middleware/validate.middleware');
const { createMemberSchema, updateMemberSchema } = require('../validation/teamMember.validation');

router.post('/', validate(createMemberSchema), controller.createMember);
router.get('/', controller.getAllMembers);
router.get('/:id', controller.getMemberById);
router.get('/project/:projectId', controller.getMembersByProject);
router.put('/:id', validate(updateMemberSchema), controller.updateMember);
router.delete('/:id', controller.deleteMember);

module.exports = router;
