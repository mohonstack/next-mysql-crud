import mysql from "mysql2/promise";

export const db = globalThis.db ?? mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  dateStrings: true, // DATE columns come back as 'YYYY-MM-DD' strings, not JS Date objects
});
globalThis.db = db; // reuse the pool across hot reloads
