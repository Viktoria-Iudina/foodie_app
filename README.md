# NextLevel Food

A small Next.js app for sharing and browsing meals, built as a learning project while following a Next.js course.

**Live demo:** https://share-meals.netlify.app

## Features
- Browse meals shared by the community
- View a meal's details: image, summary, author and instructions
- Share your own meal through a form with image upload and validation
- New meals appear in the list right after sharing
- Loading and error states, and a custom "not found" page

## Tech stack
- **Next.js** (App Router) and **React**
- **Turso** (hosted SQLite) for the database
- **Cloudinary** for image storage
- **CSS Modules** for styling
- **Netlify** for hosting

## Concepts practiced
- Server and client components (`'use client'`, `async` server components)
- Dynamic routes (`[mealSlug]`), `notFound()` and dynamic metadata with `generateMetadata`
- Server Actions with `useActionState` for form handling and server-side validation
- Cache revalidation with `revalidatePath`
- Image optimization with `next/image`
- Input sanitization (`xss`) and slug generation (`slugify`)
- Moving from a local SQLite file to hosted services so the app works in production

## Getting started
Requires Node.js v26.11.1 or higher.

```bash
git clone https://github.com/Viktoria-Iudina/foodie_app.git
cd foodie_app
npm install
```

Create a `.env.local` file in the project root:
```
TURSO_DATABASE_URL=
TURSO_AUTH_TOKEN=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

Then start the development server:
```bash
npm run dev
```

The app runs at http://localhost:3000. For a production build, run `npm run build` and then `npm start`.

## Database
Meals are stored in a Turso database. To use your own, create a database and a token in Turso, then create the table:

```sql
CREATE TABLE meals (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  image TEXT NOT NULL,
  summary TEXT NOT NULL,
  instructions TEXT NOT NULL,
  creator TEXT NOT NULL,
  creator_email TEXT NOT NULL
);
```

Uploaded images are stored in Cloudinary, and only their URLs are saved in the database.

## Changes from the course
- The course stores data in a local SQLite file and images in the `public` folder. Neither works on serverless hosting, so I replaced them with Turso and Cloudinary.
- Adapted the code to Next.js 16 (for example, `params` is now a Promise and must be awaited).
- Redesigned the interface with a lighter, bolder style.

## Status
Learning project, not intended for production. Anyone can submit a meal, and the author's email is shown on the meal page.
