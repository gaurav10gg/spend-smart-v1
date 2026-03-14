// schema.js
// All CREATE TABLE statements
// Called once on app startup via database.js

/**
 * Create all tables if they don't exist
 * @param {SQLite.SQLiteDatabase} db
 */
export async function createTables(db) {
  await db.execAsync(`

    CREATE TABLE IF NOT EXISTS transactions (
      id            INTEGER PRIMARY KEY AUTOINCREMENT,
      vpa           TEXT,
      merchant_name TEXT,
      amount        REAL,
      category      TEXT,
      timestamp     INTEGER,
      source        TEXT,
      note          TEXT,
      raw_upi       TEXT
    );

    CREATE TABLE IF NOT EXISTS merchants (
      vpa          TEXT PRIMARY KEY,
      display_name TEXT,
      category     TEXT,
      visit_count  INTEGER DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS budgets (
      category     TEXT PRIMARY KEY,
      limit_amount REAL,
      alert_at     REAL DEFAULT 80
    );

    CREATE TABLE IF NOT EXISTS categories (
      id   INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT UNIQUE,
      icon TEXT,
      color TEXT
    );

  `);

  // Seed categories table with defaults if empty
  await seedCategories(db);
}

async function seedCategories(db) {
  const existing = await db.getFirstAsync('SELECT COUNT(*) as count FROM categories');
  if (existing.count > 0) return;

  const categories = [
    { name: 'Food & Dining',    icon: '🍔', color: '#FF6B6B' },
    { name: 'Transport',        icon: '🚗', color: '#4ECDC4' },
    { name: 'Shopping',         icon: '🛍️', color: '#45B7D1' },
    { name: 'Groceries',        icon: '🛒', color: '#96CEB4' },
    { name: 'Entertainment',    icon: '🎬', color: '#FFEAA7' },
    { name: 'Subscriptions',    icon: '📱', color: '#DDA0DD' },
    { name: 'Medical',          icon: '💊', color: '#98D8C8' },
    { name: 'Education',        icon: '📚', color: '#F7DC6F' },
    { name: 'Utilities & Bills',icon: '⚡', color: '#BB8FCE' },
    { name: 'Travel',           icon: '✈️', color: '#85C1E9' },
    { name: 'EMI & Finance',    icon: '🏦', color: '#F0B27A' },
    { name: 'Others',           icon: '📦', color: '#BDC3C7' },
  ];

  for (const cat of categories) {
    await db.runAsync(
      'INSERT OR IGNORE INTO categories (name, icon, color) VALUES (?, ?, ?)',
      [cat.name, cat.icon, cat.color]
    );
  }
}