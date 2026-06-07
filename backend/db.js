const Database = require('better-sqlite3');
const path = require('path');

const dbPath = process.env.DB_PATH || path.join(__dirname, 'suggestions.db');
const db = new Database(dbPath);
db.pragma('journal_mode = WAL');

db.exec(`
  CREATE TABLE IF NOT EXISTS suggestions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    employee_id TEXT,
    employee_name TEXT,
    branch_name TEXT,
    department TEXT,
    category TEXT NOT NULL,
    title TEXT NOT NULL,
    details TEXT NOT NULL,
    attachment TEXT,
    is_anonymous INTEGER DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'New',
    reviewer TEXT,
    remarks TEXT,
    submission_date TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );
`);

// ---- Migration: Idea Scoring & Rewards columns ----
const cols = db.prepare('PRAGMA table_info(suggestions)').all().map(c => c.name);
const addCol = (name, def) => {
  if (!cols.includes(name)) db.exec(`ALTER TABLE suggestions ADD COLUMN ${name} ${def}`);
};
addCol('score_cost_saving', 'INTEGER');
addCol('score_process_improvement', 'INTEGER');
addCol('score_customer_experience', 'INTEGER');
addCol('score_compliance_improvement', 'INTEGER');
addCol('total_score', 'INTEGER');
addCol('reward_amount', 'INTEGER');
addCol('scored_at', 'TEXT');

module.exports = db;
