
const Task = require('../models/task.model');

class TaskRepository {
  async create(data) {
    return await Task.create(data);
  }

  async findAll() {
    return await Task.find().populate('projectId', 'title');
  }

  async findById(id) {
    return await Task.findById(id).populate('projectId', 'title');
  }

  async findByProject(projectId) {
    return await Task.find({ projectId }).populate('projectId', 'title');
  }

  async update(id, data) {
    return await Task.findByIdAndUpdate(id, data, { new: true });
  }

  async delete(id) {
    return await Task.findByIdAndDelete(id);
  }
}

module.exports = new TaskRepository();
