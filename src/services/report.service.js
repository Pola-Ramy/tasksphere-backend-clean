const fs = require('fs');
const path = require('path');
const Project = require('../models/project.model');
const Task = require('../models/task.model');
const TeamMember = require('../models/teamMember.model');

class ReportService {
  async generateProjectReport() {
    const projects = await Project.find().populate('teamMembers', 'name email role');
    const reportPath = path.join(__dirname, '../../reports/projects-report.json');
    fs.writeFileSync(reportPath, JSON.stringify(projects, null, 2));
    return { message: '✅ Project report generated', path: reportPath };
  }

  async generateTaskReport() {
    const tasks = await Task.find().populate('projectId', 'title');
    const reportPath = path.join(__dirname, '../../reports/tasks-report.json');
    fs.writeFileSync(reportPath, JSON.stringify(tasks, null, 2));
    return { message: '✅ Task report generated', path: reportPath };
  }

  async generateTeamReport() {
    const members = await TeamMember.find().populate('projectId', 'title');
    const reportPath = path.join(__dirname, '../../reports/team-report.json');
    fs.writeFileSync(reportPath, JSON.stringify(members, null, 2));
    return { message: '✅ Team report generated', path: reportPath };
  }
}

module.exports = new ReportService();
