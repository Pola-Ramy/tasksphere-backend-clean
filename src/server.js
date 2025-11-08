// Server Startup (HTTP)

require('dotenv').config();
const http = require('http');
const app = require('./app');
const { connectDB } = require('./config/db');

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);

const start = async () => {
    // Connect With DB first
    const dbConnected = await connectDB(process.env.MONGO_URI);
    if (!dbConnected) {
        console.warn('Warning: MongoDB not connected — starting server without DB.');
    }

    server.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

start();
