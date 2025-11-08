const teamMemberRepository = require('../repositories/teamMember.repository');

class TeamMemberService {
  async createMember(data) {
    if (!data.projectId) throw new Error('projectId is required');
    return await teamMemberRepository.create(data);
  }

  async getAllMembers() {
    return await teamMemberRepository.findAll();
  }

  async getMemberById(id) {
    const member = await teamMemberRepository.findById(id);
    if (!member) throw new Error('Team member not found');
    return member;
  }

  async getMembersByProject(projectId) {
    return await teamMemberRepository.findByProject(projectId);
  }

  async updateMember(id, data) {
    const updated = await teamMemberRepository.update(id, data);
    if (!updated) throw new Error('Team member not found for update');
    return updated;
  }

  async deleteMember(id) {
    const deleted = await teamMemberRepository.delete(id);
    if (!deleted) throw new Error('Team member not found for deletion');
    return deleted;
  }
}

module.exports = new TeamMemberService();
