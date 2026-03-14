// database.js
// Initializes SQLite connection and exports the db instance
// Every other db file imports from here — never initialize SQLite anywhere else

import * as SQLite from 'expo-sqlite';
import { createTables } from './schema';

let db = null;

/**
 * Get the database instance (singleton)
 * @returns {SQLite.SQLiteDatabase}
 */
export async function getDatabase() {
  if (db) return db;

  db = await SQLite.openDatabaseAsync('spendsmart.db');

  // Enable WAL mode for better performance
  await db.execAsync('PRAGMA journal_mode = WAL;');

  // Create all tables if they don't exist
  await createTables(db);

  return db;
}