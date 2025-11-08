const Joi = require('joi');

const createTaskSchema = Joi.object({
    title: Joi.string().min(3).required(),
    description: Joi.string().allow(''),
    projectId: Joi.string().required(),
    priority: Joi.string().valid('low', 'medium', 'high').default('medium'),
    dueDate: Joi.date().greater('now'),
});

const updateTaskSchema = Joi.object({
    title: Joi.string().min(3),
    description: Joi.string().allow(''),
    status: Joi.string().valid('pending', 'in-progress', 'completed'),
    priority: Joi.string().valid('low', 'medium', 'high'),
    dueDate: Joi.date().greater('now'),
});

module.exports = { createTaskSchema, updateTaskSchema };
