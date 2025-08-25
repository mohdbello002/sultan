const { openDb } = require('../db/database');

async function recordAttendance(psn_number) {
    const db = await openDb();

    // First, find the staff member by PSN number
    const staff = await db.get('SELECT * FROM staff WHERE psn_number = ?', [psn_number]);

    if (!staff) {
        await db.close();
        throw new Error('Staff with this PSN number not found');
    }

    // Then, create the attendance record
    const result = await db.run(
        'INSERT INTO attendance (staff_id) VALUES (?)',
        [staff.id]
    );

    await db.close();

    // Return the full staff details so the client can display them
    return staff;
}

async function getAllAttendance() {
    const db = await openDb();
    const records = await db.all(`
        SELECT
            attendance.id,
            attendance.timestamp,
            staff.name,
            staff.psn_number
        FROM attendance
        JOIN staff ON attendance.staff_id = staff.id
        ORDER BY attendance.timestamp DESC
    `);
    await db.close();
    return records;
}

module.exports = {
  recordAttendance,
  getAllAttendance,
};
