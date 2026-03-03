import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import * as schema from '../../../db/schema';

const dbPath = '/Users/giac/Web/0_myWebsites/26_giacomosepe/db/content.db';

const sqlite = new Database(dbPath);
export const db = drizzle(sqlite, { schema });
