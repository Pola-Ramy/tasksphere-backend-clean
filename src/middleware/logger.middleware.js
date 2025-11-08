const fs = require('fs');
const path = require('path');

const logFilePath = path.join(__dirname, '../../logs/requests.log');

const loggerMiddleware = (req, res, next) => {
  const logEntry = `[${new Date().toISOString()}] ${req.method} ${req.originalUrl}\n`;
  fs.appendFile(logFilePath, logEntry, (err) => {
    if (err) console.error('Error writing log:', err);
  });
  next();
};

module.exports = loggerMiddleware;
