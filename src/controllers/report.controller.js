const reportService = require('../services/report.service');

exports.generateProjectReport = async (req, res) => {
    try {
        const result = await reportService.generateProjectReport();
        res.json(result);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.generateTaskReport = async (req, res) => {
    try {
        const result = await reportService.generateTaskReport();
        res.json(result);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.generateTeamReport = async (req, res) => {
    try {
        const result = await reportService.generateTeamReport();
        res.json(result);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
