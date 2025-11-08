
const Project = require('../models/project.model');

class ProjectRepository {
  async create(data) {
    return await Project.create(data);
  }

  async findAll() {
    return await Project.find()
    // .populate('teamMembers');
  }

  async findById(id) {
    return await Project.findById(id)
    // .populate('teamMembers');
  }

  async update(id, data) {
    return await Project.findByIdAndUpdate(id, data, { new: true });
  }

  async delete(id) {
    return await Project.findByIdAndDelete(id);
  }
}

module.exports = new ProjectRepository();
