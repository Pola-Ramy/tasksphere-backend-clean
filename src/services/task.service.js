
const taskRepository = require('../repositories/task.repository');

class TaskService {
  async createTask(data) {
    if (!data.projectId) throw new Error('projectId is required');
    return await taskRepository.create(data);
  }

  async getAllTasks() {
    return await taskRepository.findAll();
  }

  async getTaskById(id) {
    const task = await taskRepository.findById(id);
    if (!task) throw new Error('Task not found');
    return task;
  }

  async getTasksByProject(projectId) {
    return await taskRepository.findByProject(projectId);
  }

  async updateTask(id, data) {
    const updated = await taskRepository.update(id, data);
    if (!updated) throw new Error('Task not found for update');
    return updated;
  }

  async deleteTask(id) {
    const deleted = await taskRepository.delete(id);
    if (!deleted) throw new Error('Task not found for deletion');
    return deleted;
  }
}

module.exports = new TaskService();
