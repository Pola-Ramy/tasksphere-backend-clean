const Joi = require('joi');

const createProjectSchema = Joi.object({
    title: Joi.string().min(3).max(100).required(),
    description: Joi.string().allow(''),
    deadline: Joi.date().greater('now').required(),
    status: Joi.string().valid('pending', 'in-progress', 'completed').default('pending'),
});

const updateProjectSchema = Joi.object({
    title: Joi.string().min(3).max(100),
    description: Joi.string().allow(''),
    deadline: Joi.date().greater('now'),
    status: Joi.string().valid('pending', 'in-progress', 'completed'),
});

module.exports = { createProjectSchema, updateProjectSchema };
