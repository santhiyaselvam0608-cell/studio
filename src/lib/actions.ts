"use server";

import { getPersonalizedRecommendations } from "@/ai/flows/personalized-product-recommendations";

export async function getAiRecommendationsAction(browsingHistory: string[], numberOfRecommendations: number) {
  try {
    const result = await getPersonalizedRecommendations({
      browsingHistory,
      numberOfRecommendations,
    });
    return result.productIds;
  } catch (error) {
    console.error("Error getting AI recommendations:", error);
    return [];
  }
}
