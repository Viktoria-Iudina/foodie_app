import Link from 'next/link';
import { Suspense } from 'react';
import classes from './page.module.css';
import { getAllMeals } from '@/lib/meals';

import MealsGrid from '@/components/meals/meals-grid';

export const metadata = {
  title: 'All Meals',
  description: 'Explore a variety of delicious meals shared by our community. Find your next favorite recipe and enjoy cooking!',
};

async function Meals() {
  const meals = await getAllMeals();
  return <MealsGrid meals={meals} />;
}

export default function MealsPage() {
  return (
    <>
      <header className={classes.header}>
        <h1>Delicious meals, created{' '} <span className={classes.highlight}>by you</span></h1>
        <p>Choose your favourite recipe and cook it yourself. It is easy and fun!</p>
        <p className={classes.cta}>
          <Link href="/meals/share">Share your recipe</Link>
        </p>
      </header>
      <main className={classes.main}>
        <Suspense fallback={<p className={classes.loading}>Loading...</p>}>
          <Meals />
        </Suspense>
      </main>
    </>
  );
}
