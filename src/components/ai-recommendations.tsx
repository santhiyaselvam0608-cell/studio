"use client";

import { useState, useEffect } from "react";
import { ProductCard } from "./product-card";
import { getProductById } from "@/lib/data";
import type { Product } from "@/lib/types";
import { getAiRecommendationsAction } from "@/lib/actions";
import { Skeleton } from "@/components/ui/skeleton";

interface AiRecommendationsProps {
  browsingHistory: string[];
  currentProductId?: string;
  onView: (productId: string) => void;
}

export function AiRecommendations({ browsingHistory, currentProductId, onView }: AiRecommendationsProps) {
  const [recommendations, setRecommendations] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (browsingHistory.length === 0) {
      setRecommendations([]);
      return;
    }

    async function fetchRecommendations() {
      setLoading(true);
      try {
        const recommendedIds = await getAiRecommendationsAction(browsingHistory, 4);
        const recommendedProducts = recommendedIds
          .map(getProductById)
          .filter((p): p is Product => p !== undefined && p.id !== currentProductId);
        
        setRecommendations(recommendedProducts.slice(0, 4));
      } catch (error) {
        console.error("Failed to fetch AI recommendations:", error);
        setRecommendations([]);
      } finally {
        setLoading(false);
      }
    }

    fetchRecommendations();
  }, [browsingHistory, currentProductId]);
  
  if (browsingHistory.length === 0 && !loading) {
    return null;
  }

  return (
    <div className="mt-16">
      <h2 className="mb-6 text-2xl font-bold tracking-tight">
        Recommended For You
      </h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex flex-col space-y-3">
              <Skeleton className="h-[225px] w-full rounded-xl" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-[250px]" />
                <Skeleton className="h-4 w-[200px]" />
              </div>
            </div>
          ))
        ) : recommendations.length > 0 ? (
          recommendations.map((product) => (
            <ProductCard key={product.id} product={product} onView={onView} />
          ))
        ) : (
          !loading && <p className="col-span-full text-muted-foreground">No recommendations available at the moment.</p>
        )}
      </div>
    </div>
  );
}
