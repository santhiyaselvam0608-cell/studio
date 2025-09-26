"use client";

import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import type { Product, Category } from "@/lib/types";
import { ProductCard } from "@/components/product-card";
import { AiRecommendations } from "@/components/ai-recommendations";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown } from "lucide-react";
import { getAllCategories } from "@/lib/data";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import Image from "next/image";
import { getImageUrl } from "@/lib/data";

interface ProductGridProps {
  products: Product[];
  category?: Category;
}

export function ProductGrid({ products, category }: ProductGridProps) {
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get("q") ?? "";

  const [sortOrder, setSortOrder] = useState("name-asc");
  const [browsingHistory, setBrowsingHistory] = useState<string[]>([]);
  const [viewedProduct, setViewedProduct] = useState<Product | null>(null);

  const categories = getAllCategories();

  const handleViewProduct = (productId: string) => {
    const product = products.find(p => p.id === productId);
    if(product) {
      setViewedProduct(product);
      setBrowsingHistory((prev) => {
        const updatedHistory = [productId, ...prev.filter((id) => id !== productId)];
        return updatedHistory.slice(0, 5); // Keep last 5 viewed items
      });
    }
  };

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = products.filter((product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return filtered.sort((a, b) => {
      switch (sortOrder) {
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "name-asc":
          return a.name.localeCompare(b.name);
        case "name-desc":
          return b.name.localeCompare(a.name);
        default:
          return 0;
      }
    });
  }, [products, searchQuery, sortOrder]);

  const categoryName = category?.name ?? "All Products";

  return (
    <>
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-bold tracking-tight md:text-4xl">
          {categoryName}
        </h1>
        <p className="text-muted-foreground">
          {filteredAndSortedProducts.length} product{filteredAndSortedProducts.length !== 1 ? 's' : ''} found
          {searchQuery && ` for "${searchQuery}"`}
        </p>
      </div>

      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
            <span className="text-sm font-medium">Sort by:</span>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="flex items-center gap-2">
                  <span>
                    {sortOrder === "price-asc" && "Price: Low to High"}
                    {sortOrder === "price-desc" && "Price: High to Low"}
                    {sortOrder === "name-asc" && "Name: A to Z"}
                    {sortOrder === "name-desc" && "Name: Z to A"}
                  </span>
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuRadioGroup value={sortOrder} onValueChange={setSortOrder}>
                  <DropdownMenuRadioItem value="name-asc">Name: A to Z</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="name-desc">Name: Z to A</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="price-asc">Price: Low to High</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="price-desc">Price: High to Low</DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
        </div>
      </div>
      
      {filteredAndSortedProducts.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredAndSortedProducts.map((product) => (
            <ProductCard key={product.id} product={product} onView={handleViewProduct} />
          ))}
        </div>
      ) : (
         <div className="flex h-64 flex-col items-center justify-center text-center">
            <p className="text-lg font-medium">No products found</p>
            <p className="text-muted-foreground">Try adjusting your search or filters.</p>
        </div>
      )}

      <AiRecommendations browsingHistory={browsingHistory} currentProductId={viewedProduct?.id} onView={handleViewProduct} />

      {viewedProduct && (
        <Dialog open={!!viewedProduct} onOpenChange={(isOpen) => !isOpen && setViewedProduct(null)}>
          <DialogContent className="sm:max-w-3xl">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="relative aspect-square">
                <Image src={getImageUrl(viewedProduct.imageId)} alt={viewedProduct.name} fill className="rounded-md object-cover" />
              </div>
              <div className="flex flex-col">
                <DialogHeader>
                  <DialogTitle className="mb-2 text-2xl">{viewedProduct.name}</DialogTitle>
                  <DialogDescription className="text-base">{viewedProduct.description}</DialogDescription>
                </DialogHeader>
                <div className="mt-4 flex-1">
                  <p className="text-2xl font-bold">${viewedProduct.price.toFixed(2)}</p>
                </div>
                {/* ProductCard already handles add to cart/wishlist, so we can omit it here or replicate the logic */}
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}
