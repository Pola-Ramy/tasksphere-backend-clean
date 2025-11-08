const teamMemberService = require('../services/teamMember.service');

exports.createMember = async (req, res) => {
  try {
    const member = await teamMemberService.createMember(req.body);
    res.status(201).json(member);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getAllMembers = async (req, res) => {
  try {
    const members = await teamMemberService.getAllMembers();
    res.json(members);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getMemberById = async (req, res) => {
  try {
    const member = await teamMemberService.getMemberById(req.params.id);
    res.json(member);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
};

exports.getMembersByProject = async (req, res) => {
  try {
    const members = await teamMemberService.getMembersByProject(req.params.projectId);
    res.json(members);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
};

exports.updateMember = async (req, res) => {
  try {
    const updated = await teamMemberService.updateMember(req.params.id, req.body);
    res.json(updated);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
};

exports.deleteMember = async (req, res) => {
  try {
    const deleted = await teamMemberService.deleteMember(req.params.id);
    res.json({ message: 'Member deleted', deleted });
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
};
