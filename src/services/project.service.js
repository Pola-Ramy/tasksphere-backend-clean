const projectRepository = require('../repositories/project.repository');

class ProjectService {
  async createProject(data) {
    if (!data.title) throw new Error('Project title is required');
    return await projectRepository.create(data);
  }

  async getAllProjects() {
    return await projectRepository.findAll();
  }

  async getProjectById(id) {
    const project = await projectRepository.findById(id);
    if (!project) throw new Error('Project not found');
    return project;
  }

  async updateProject(id, data) {
    const updated = await projectRepository.update(id, data);
    if (!updated) throw new Error('Project not found for update');
    return updated;
  }

  async deleteProject(id) {
    const deleted = await projectRepository.delete(id);
    if (!deleted) throw new Error('Project not found for deletion');
    return deleted;
  }
}

module.exports = new ProjectService();
