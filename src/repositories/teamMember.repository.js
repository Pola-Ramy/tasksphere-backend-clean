const TeamMember = require('../models/teamMember.model');

class TeamMemberRepository {
  async create(data) {
    return await TeamMember.create(data);
  }

  async findAll() {
    return await TeamMember.find().populate('projectId', 'title');
  }

  async findById(id) {
    return await TeamMember.findById(id).populate('projectId', 'title');
  }

  async findByProject(projectId) {
    return await TeamMember.find({ projectId }).populate('projectId', 'title');
  }

  async update(id, data) {
    return await TeamMember.findByIdAndUpdate(id, data, { new: true });
  }

  async delete(id) {
    return await TeamMember.findByIdAndDelete(id);
  }
}

module.exports = new TeamMemberRepository();
