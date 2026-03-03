import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import * as schema from '../../../db/schema';
import { resolve } from 'path';

const dbPath = resolve(process.cwd(), '../db/content.db');

const sqlite = new Database(dbPath);
export const db = drizzle(sqlite, { schema });
