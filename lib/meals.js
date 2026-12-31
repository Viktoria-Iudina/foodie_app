import { createClient } from '@libsql/client';
import slugify from 'slugify';
import xss from 'xss';
import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

function uploadImage(buffer) {
  return new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream(
        {
          folder: 'meals',
          resource_type: 'image',
          allowed_formats: ['jpg', 'jpeg', 'png'],
        },
        (error, result) => {
          if (error) return reject(error);
          resolve(result);
        }
      )
      .end(buffer);
  });
}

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

  const buffer = Buffer.from(await mealData.image.arrayBuffer());
  const uploaded = await uploadImage(buffer);
  mealData.image = uploaded.secure_url;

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