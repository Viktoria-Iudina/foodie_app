'use server';

import { saveMeal } from './meals';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

function isInvalidText(text) {
  return !text || text.trim().length === 0;
}

export async function shareMeal(prevState, formData) {
  const mealData = {
    creator: formData.get('name'),
    creator_email: formData.get('email'),
    title: formData.get('title'),
    summary: formData.get('summary'),
    instructions: formData.get('instructions'),
    image: formData.get('image'),
  };

  if (
    isInvalidText(mealData.creator) ||
    isInvalidText(mealData.creator_email) ||
    !mealData.creator_email.includes('@') ||
    isInvalidText(mealData.title) ||
    isInvalidText(mealData.summary) ||
    isInvalidText(mealData.instructions) ||
    !mealData.image ||
    mealData.image.size === 0
  ) {
    return {
      message: 'Invalid input.'
    };
  }

  await saveMeal(mealData);
  revalidatePath('/meals');
  redirect('/meals');
}