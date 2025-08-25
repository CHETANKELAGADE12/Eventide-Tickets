'use server';

import { eventRecommendations } from '@/ai/flows/event-recommendations';
import { z } from 'zod';

const recommendationsSchema = z.object({
  userPreferences: z.string().min(10, { message: 'Please describe your preferences in a bit more detail.' }),
  pastBookings: z.string().min(10, { message: 'Please describe your past bookings in a bit more detail.' }),
});

export async function getAIRecommendations(prevState: any, formData: FormData) {
  const validatedFields = recommendationsSchema.safeParse({
    userPreferences: formData.get('userPreferences'),
    pastBookings: formData.get('pastBookings'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Invalid form data. Please provide more detail.',
      errors: validatedFields.error.flatten().fieldErrors,
      recommendations: [],
    };
  }
  
  try {
    const result = await eventRecommendations(validatedFields.data);
    if (result && result.recommendations && result.recommendations.length > 0) {
        return { message: 'Success', recommendations: result.recommendations, errors: {} };
    }
    return { message: 'We couldn\'t find any recommendations based on your input. Try being more specific!', recommendations: [], errors: {} };
  } catch (error) {
    console.error(error);
    return { message: 'An unexpected error occurred while fetching recommendations.', recommendations: [], errors: {} };
  }
}
