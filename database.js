
const Database = require('better-sqlite3');

const db = new Database('students.db');

// Create students table
db.prepare(`
    CREATE TABLE IF NOT EXISTS students (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        age INTEGER NOT NULL
    )
`).run();

module.exports = db;
