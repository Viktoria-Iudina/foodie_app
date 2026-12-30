const sql = require('better-sqlite3');
const { createClient } = require('@libsql/client');

const local = sql('meals.db');
const turso = createClient({
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

async function migrate() {
  await turso.execute(`
    CREATE TABLE IF NOT EXISTS meals (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      image TEXT NOT NULL,
      summary TEXT NOT NULL,
      instructions TEXT NOT NULL,
      creator TEXT NOT NULL,
      creator_email TEXT NOT NULL
    )
  `);

  const meals = local.prepare('SELECT * FROM meals').all();

  for (const m of meals) {
    await turso.execute({
      sql: `INSERT OR IGNORE INTO meals
            (slug, title, image, summary, instructions, creator, creator_email)
            VALUES (?, ?, ?, ?, ?, ?, ?)`,
      args: [m.slug, m.title, m.image, m.summary, m.instructions, m.creator, m.creator_email],
    });
  }

  console.log(`Copied ${meals.length} meals to Turso.`);
}

migrate();