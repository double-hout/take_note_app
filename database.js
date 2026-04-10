const database = require('better-sqlite3')
const db = new database('notes.db')

db.exec(`
    CREATE TABLE IF NOT EXISTS notes(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT not NULL,
        content TEXT NOT NULL,
        create_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
    ` )

module.exports = db