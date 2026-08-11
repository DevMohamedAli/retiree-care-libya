import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { db, closeDb } from './lib/db.js';

const dirname = path.dirname(fileURLToPath(import.meta.url));
const migrationPath = path.resolve(dirname, '../sql/001_init.sql');

try {
  const sql = await readFile(migrationPath, 'utf8');
  await db.query(sql);
  console.log('Migration completed');
} finally {
  await closeDb();
}
