import Database from "better-sqlite3";

const db = new Database("./db/content.db");

db.exec(`
  DROP TABLE IF EXISTS translation_reviews;
  DROP TABLE IF EXISTS cases;
  DROP TABLE IF EXISTS content;
  DROP TABLE IF EXISTS settings;

  CREATE TABLE content (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    page TEXT NOT NULL,
    section TEXT NOT NULL,
    field TEXT NOT NULL,
    value_en TEXT NOT NULL,
    value_it TEXT,
    status TEXT DEFAULT 'draft',
    updated_at TEXT NOT NULL
  );

  CREATE TABLE cases (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    company TEXT NOT NULL,
    description_en TEXT NOT NULL,
    description_it TEXT,
    result_en TEXT NOT NULL,
    result_it TEXT,
    order_index INTEGER DEFAULT 0,
    status TEXT DEFAULT 'draft',
    updated_at TEXT NOT NULL
  );

  CREATE TABLE translation_reviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    table_name TEXT NOT NULL,
    record_id INTEGER NOT NULL,
    field TEXT NOT NULL,
    value_en TEXT NOT NULL,
    suggestion_it TEXT,
    feedback TEXT,
    approved INTEGER DEFAULT 0,
    created_at TEXT NOT NULL
  );

  CREATE TABLE settings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    key TEXT NOT NULL UNIQUE,
    value TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );
`);

// Seed content
const now = new Date().toISOString();

const insert = db.prepare(`
  INSERT INTO content (page, section, field, value_en, status, updated_at)
  VALUES (?, ?, ?, ?, 'published', ?)
`);

// Hero
insert.run(
  "home",
  "hero",
  "statement",
  "Business value grows through clear financial reporting, customer-driven positioning, and scalable operations.",
  now,
);

// Intro paragraphs
insert.run(
  "home",
  "intro",
  "para_1",
  "Investors acquire businesses with clean financials, strong positioning, and operational discipline. I build those.",
  now,
);
insert.run(
  "home",
  "intro",
  "para_2",
  "Most CEOs are the business. Every decision, every client, every problem flows through them. A company that can't run without its owner has no value on the market — it's a job, not an asset.",
  now,
);
insert.run(
  "home",
  "intro",
  "para_3",
  "I work alongside owners and investors to build the systems, the positioning, and the financial structure that make a business transferable, scalable, and attractive to PE funds and strategic buyers.",
  now,
);
insert.run(
  "home",
  "intro",
  "para_4",
  "15 years building value across LP investment, portfolio operations, and founder-led companies. Columbia MBA. €80M+ in originated transactions.",
  now,
);

// Settings
const insertSetting = db.prepare(`
  INSERT INTO settings (key, value, updated_at) VALUES (?, ?, ?)
`);
insertSetting.run(
  "linkedin_url",
  "https://www.linkedin.com/in/giacomosepe",
  now,
);
insertSetting.run("substack_url", "https://giacomosepe.substack.com", now);

// Seed cases
const insertCase = db.prepare(`
  INSERT INTO cases (company, description_en, result_en, order_index, status, updated_at)
  VALUES (?, ?, ?, ?, 'published', ?)
`);
insertCase.run(
  "IPE Holdings Family Office",
  "Portfolio oversight and COO of Cotolicious.",
  "Built financial dashboards, streamlined operations, prepared and executed successful exit.",
  1,
  now,
);
insertCase.run(
  "De Picciotto Family Office",
  "Managed multi-company investment portfolio across hospitality and entertainment.",
  "Supported capital partnerships and divestments.",
  2,
  now,
);
insertCase.run(
  "EQValue Private Equity",
  "Investment professional across €1-10M portfolio holdings.",
  "Originated and closed 4 investments. Performance monitoring across holdings.",
  3,
  now,
);

console.log("✅ Database seeded!");
db.close();
