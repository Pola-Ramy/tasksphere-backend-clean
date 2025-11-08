const Joi = require('joi');

const createMemberSchema = Joi.object({
    name: Joi.string().min(3).required(),
    email: Joi.string().email().required(),
    role: Joi.string().valid('developer', 'designer', 'manager', 'tester').default('developer'),
    projectId: Joi.string().required(),
});

const updateMemberSchema = Joi.object({
    name: Joi.string().min(3),
    email: Joi.string().email(),
    role: Joi.string().valid('developer', 'designer', 'manager', 'tester'),
});

module.exports = { createMemberSchema, updateMemberSchema };
