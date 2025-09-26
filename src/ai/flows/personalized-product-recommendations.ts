// src/ai/flows/personalized-product-recommendations.ts
'use server';

/**
 * @fileOverview Provides personalized product recommendations based on user browsing history.
 *
 * - getPersonalizedRecommendations - A function that retrieves personalized product recommendations for a user.
 * - PersonalizedRecommendationsInput - The input type for the getPersonalizedRecommendations function.
 * - PersonalizedRecommendationsOutput - The return type for the getPersonalizedRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedRecommendationsInputSchema = z.object({
  browsingHistory: z.array(
    z.string().describe('IDs of products the user has browsed')
  ).describe('The user browsing history as a list of product ids.'),
  numberOfRecommendations: z.number().int().min(1).max(10).default(3).describe('The number of product recommendations to return.'),
});
export type PersonalizedRecommendationsInput = z.infer<typeof PersonalizedRecommendationsInputSchema>;

const PersonalizedRecommendationsOutputSchema = z.object({
  productIds: z.array(
    z.string().describe('IDs of recommended products')
  ).describe('A list of product IDs recommended for the user.'),
});
export type PersonalizedRecommendationsOutput = z.infer<typeof PersonalizedRecommendationsOutputSchema>;

export async function getPersonalizedRecommendations(input: PersonalizedRecommendationsInput): Promise<PersonalizedRecommendationsOutput> {
  return personalizedRecommendationsFlow(input);
}

const personalizedRecommendationsPrompt = ai.definePrompt({
  name: 'personalizedRecommendationsPrompt',
  input: {schema: PersonalizedRecommendationsInputSchema},
  output: {schema: PersonalizedRecommendationsOutputSchema},
  prompt: `You are an e-commerce product recommendation expert.
Given a user's browsing history, recommend a list of products that the user might be interested in.

Here is the user's browsing history:
{{#each browsingHistory}}
- {{this}}
{{/each}}

Please return a list of {{numberOfRecommendations}} product IDs.
Ensure that recommended products are different from those in browsing history.

Here are the product ids in JSON format:
{
  "productIds": []
}
`,
});

const personalizedRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedRecommendationsFlow',
    inputSchema: PersonalizedRecommendationsInputSchema,
    outputSchema: PersonalizedRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await personalizedRecommendationsPrompt(input);
    return output!;
  }
);
