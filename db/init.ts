// db/init.ts
import Database from "better-sqlite3";

const db = new Database("./db/content.db");

db.exec(`
  CREATE TABLE IF NOT EXISTS content (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    page TEXT NOT NULL,
    section TEXT NOT NULL,
    field TEXT NOT NULL,
    value_en TEXT NOT NULL,
    value_it TEXT,
    status TEXT DEFAULT 'draft',
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS translation_reviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    content_id INTEGER REFERENCES content(id),
    suggestion_it TEXT,
    feedback TEXT,
    approved INTEGER DEFAULT 0,
    created_at TEXT NOT NULL
  );
`);

console.log("✅ Database initialized!");
db.close();
