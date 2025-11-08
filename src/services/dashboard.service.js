const Project = require('../models/project.model');
const Task = require('../models/task.model');
const TeamMember = require('../models/teamMember.model');

class DashboardService {
    async getStatistics() {
        // Numbers of projects
        const totalProjects = await Project.countDocuments();

        // Numbers of tasks and their statuses
        const totalTasks = await Task.countDocuments();
        const completedTasks = await Task.countDocuments({ status: 'completed' });
        const inProgressTasks = await Task.countDocuments({ status: 'in-progress' });
        const pendingTasks = await Task.countDocuments({ status: 'pending' });

        // Numbers of team members
        const totalMembers = await TeamMember.countDocuments();

        // Projects completed
        const completedProjects = await Project.countDocuments({ status: 'completed' });

        // Task completion rate
        const completionRate =
            totalTasks > 0 ? ((completedTasks / totalTasks) * 100).toFixed(1) + '%' : '0%';

        return {
            summary: {
                totalProjects,
                completedProjects,
                totalMembers,
                totalTasks,
            },
            tasks: {
                completedTasks,
                inProgressTasks,
                pendingTasks,
                completionRate,
            },
            lastUpdated: new Date().toISOString(),
        };
    }
}

module.exports = new DashboardService();
