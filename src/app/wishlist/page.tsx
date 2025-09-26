"use client";

import { ProductCard } from "@/components/product-card";
import { useWishlist } from "@/providers/wishlist-provider";
import { Heart } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

// Dummy function to satisfy ProductCard prop
const handleView = (productId: string) => {
  console.log("Viewing product:", productId);
};

export default function WishlistPage() {
  const { wishlistItems } = useWishlist();

  return (
    <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-bold tracking-tight md:text-4xl">
          Your Wishlist
        </h1>
        <p className="text-muted-foreground">
          {wishlistItems.length} item{wishlistItems.length !== 1 ? 's' : ''} saved for later.
        </p>
      </div>

      {wishlistItems.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {wishlistItems.map((product) => (
            <ProductCard key={product.id} product={product} onView={handleView} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 py-24 text-center">
            <Heart className="mx-auto h-12 w-12 text-muted-foreground" />
            <h3 className="mt-4 text-lg font-semibold">Your wishlist is empty</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Add items you love to your wishlist to see them here.
            </p>
            <Button asChild className="mt-6 bg-accent text-accent-foreground hover:bg-accent/90">
                <Link href="/">Start Shopping</Link>
            </Button>
        </div>
      )}
    </div>
  );
}
