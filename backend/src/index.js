const express = require('express');
const { setupDatabase } = require('./db/database');

const app = express();
const port = 3000;

// Middleware
app.use(express.json()); // for parsing application/json

// API Routes
const staffRoutes = require('./api/routes/staff');
const attendanceRoutes = require('./api/routes/attendance');
const webhookRoutes = require('./api/routes/webhook');

app.use('/api/staff', staffRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/api/webhook', webhookRoutes);

app.get('/', (req, res) => {
  res.send('Hello World! This is the backend for the attendance app.');
});

// Start the server after setting up the database
console.log('Setting up database...');
// We call setupDatabase which is an async function that runs on its own
// when the database.js module is loaded. We can add more robust logic later if needed.
require('./db/database');

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
