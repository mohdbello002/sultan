const attendanceService = require('../../services/attendanceService');

async function recordAttendance(req, res) {
  try {
    // In the real app, we'd get this from the fingerprint template
    const { staff_psn_number } = req.body;
    if (!staff_psn_number) {
        return res.status(400).json({ message: 'Staff PSN number is required' });
    }
    const attendanceRecord = await attendanceService.recordAttendance(staff_psn_number);
    res.status(201).json(attendanceRecord);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

async function getAllAttendance(req, res) {
    try {
        const records = await attendanceService.getAllAttendance();
        res.json(records);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

module.exports = {
  recordAttendance,
  getAllAttendance,
};
