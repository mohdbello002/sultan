const sqlite3 = require('sqlite3').verbose();
const { open } = require('sqlite');

// Function to open the database connection
async function openDb() {
  return open({
    filename: './lgea.db',
    driver: sqlite3.Database
  });
}

// Function to initialize the database schema
async function setupDatabase() {
  const db = await openDb();

  // Use serialize to ensure statements run in order
  await db.exec('PRAGMA foreign_keys = ON;');

  await db.exec(`
    CREATE TABLE IF NOT EXISTS staff (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      psn_number TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      rank TEXT,
      designation TEXT,
      photo_path TEXT,
      fingerprint_template TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `);

  await db.exec(`
    CREATE TABLE IF NOT EXISTS attendance (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      staff_id INTEGER NOT NULL,
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (staff_id) REFERENCES staff(id)
    );
  `);

  console.log('Database schema is set up.');
  await db.close();
}

setupDatabase().catch(err => {
    console.error('Failed to setup database:', err);
});

module.exports = { openDb };
