const dashboardService = require('../services/dashboard.service');

exports.getDashboardStats = async (req, res) => {
    try {
        const stats = await dashboardService.getStatistics();
        res.json({
            success: true,
            data: stats,
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message,
        });
    }
};
