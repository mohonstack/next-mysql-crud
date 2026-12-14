# TaskFlow — Next.js + MySQL To-Do List

A small to-do app with a 3D-animated UI, backed by MySQL.

Needs Node.js 20.9+ and a running MySQL server.

1. Create the database: `mysql -u root -p < schema.sql` (or paste schema.sql into phpMyAdmin / Workbench).
2. Put your MySQL password in `.env.local` (`DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`).
3. `npm install`
4. `npm run dev`, then open http://localhost:3000

There is no login, so add authentication before putting this online.
