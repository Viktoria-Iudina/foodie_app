import { createClient } from '@libsql/client';
import slugify from 'slugify';
import xss from 'xss';
import fs from 'fs';

const db = createClient({
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

export async function getAllMeals() {
  // await new Promise((resolve) => setTimeout(resolve, 2000));

  const result = await db.execute('SELECT * FROM meals');
  return result.rows.map((row) => ({ ...row }));
}

export async function getMeal(slug) {
  const result = await db.execute({
    sql: 'SELECT * FROM meals WHERE slug = ?',
    args: [slug],
  });

  const row = result.rows[0];
  return row ? { ...row } : undefined;
}

export async function saveMeal(mealData) {
  mealData.slug = slugify(mealData.title, { lower: true });
  mealData.instructions = xss(mealData.instructions);

  const extension = mealData.image.name.split('.').pop();
  const fileName = `${mealData.slug}.${extension}`;

  const stream = fs.createWriteStream(`public/images/${fileName}`);
  const bufferedImage = await mealData.image.arrayBuffer();

  stream.write(Buffer.from(bufferedImage), (error) => {
    if (error) {
      throw new Error('Saving image failed');
    }
  });

  mealData.image = `/images/${fileName}`;

  await db.execute({
    sql: `INSERT INTO meals
          (title, slug, summary, instructions, image, creator, creator_email)
          VALUES (?, ?, ?, ?, ?, ?, ?)`,
    args: [
      mealData.title,
      mealData.slug,
      mealData.summary,
      mealData.instructions,
      mealData.image,
      mealData.creator,
      mealData.creator_email,
    ],
  });
}