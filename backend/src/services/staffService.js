const { openDb } = require('../db/database');

async function getAllStaff() {
  const db = await openDb();
  const staff = await db.all('SELECT * FROM staff ORDER BY created_at DESC');
  await db.close();
  return staff;
}

async function createStaff(staffData) {
  const { psn_number, name, rank, designation, photo_path, fingerprint_template } = staffData;
  if (!psn_number || !name) {
    throw new Error('PSN number and name are required');
  }
  const db = await openDb();
  const result = await db.run(
    'INSERT INTO staff (psn_number, name, rank, designation, photo_path, fingerprint_template) VALUES (?, ?, ?, ?, ?, ?)',
    [psn_number, name, rank, designation, photo_path, fingerprint_template]
  );
  await db.close();
  return { id: result.lastID, ...staffData };
}

async function getStaffById(id) {
  const db = await openDb();
  const staff = await db.get('SELECT * FROM staff WHERE id = ?', [id]);
  await db.close();
  return staff;
}

async function updateStaff(id, staffData) {
    const { psn_number, name, rank, designation, photo_path, fingerprint_template } = staffData;
    const db = await openDb();
    const result = await db.run(
        `UPDATE staff SET
            psn_number = ?,
            name = ?,
            rank = ?,
            designation = ?,
            photo_path = ?,
            fingerprint_template = ?
        WHERE id = ?`,
        [psn_number, name, rank, designation, photo_path, fingerprint_template, id]
    );
    await db.close();
    if (result.changes === 0) {
        throw new Error('Staff not found or no changes made');
    }
    return { id, ...staffData };
}


async function deleteStaff(id) {
    const db = await openDb();
    const result = await db.run('DELETE FROM staff WHERE id = ?', [id]);
    await db.close();
    if (result.changes === 0) {
        throw new Error('Staff not found');
    }
    return { message: 'Staff deleted successfully' };
}


module.exports = {
  getAllStaff,
  createStaff,
  getStaffById,
  updateStaff,
  deleteStaff,
};
