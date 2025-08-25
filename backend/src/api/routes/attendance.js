const express = require('express');
const router = express.Router();
const attendanceController = require('../controllers/attendanceController');

// POST a new attendance record
router.post('/', attendanceController.recordAttendance);

// GET all attendance records (for reporting)
router.get('/', attendanceController.getAllAttendance);

module.exports = router;
