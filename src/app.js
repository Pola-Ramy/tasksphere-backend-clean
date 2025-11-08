// Express app initialization  
const express = require('express');
const morgan = require('morgan');
const fs = require('fs');
const path = require('path');
const loggerMiddleware = require('./middleware/logger.middleware');
const errorMiddleware = require('./middleware/error.middleware');


const app = express();
// Middleware
app.use(express.json());
app.use(morgan('dev'));
app.use(loggerMiddleware);

// project routes
const projectRoutes = require('./routes/project.routes');
app.use('/api/projects', projectRoutes);

// Task routes
const taskRoutes = require('./routes/task.routes');
app.use('/api/tasks', taskRoutes);

// Team Member routes
const teamMemberRoutes = require('./routes/teamMember.routes');
app.use('/api/members', teamMemberRoutes);

// Report routes
const reportRoutes = require('./routes/report.routes');
app.use('/api/reports', reportRoutes);

// Dashboard routes
const dashboardRoutes = require('./routes/dashboard.routes');
app.use('/api/dashboard', dashboardRoutes);

// Auth routes
const authRoutes = require('./routes/auth.routes');
app.use('/api/auth', authRoutes);




// Routes
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Error Handling Middleware
app.use(errorMiddleware);



module.exports = app;
