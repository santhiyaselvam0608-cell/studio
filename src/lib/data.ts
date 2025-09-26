import type { Product, Category } from '@/lib/types';
import placeholderData from '@/lib/placeholder-images.json';

const { placeholderImages } = placeholderData;

const products: Product[] = [
  { id: 'prod_1', name: 'Modern Smartphone', description: 'Latest model with all the new features.', price: 699.99, category: 'electronics', imageId: 'electronics-1' },
  { id: 'prod_2', name: 'Wireless Headphones', description: 'Noise-cancelling over-ear headphones.', price: 199.99, category: 'electronics', imageId: 'electronics-2' },
  { id: 'prod_3', name: 'Slim Laptop', description: 'A lightweight and powerful laptop.', price: 1299.99, category: 'electronics', imageId: 'electronics-3' },
  { id: 'prod_4', name: 'Fitness Smartwatch', description: 'Track your health and stay connected.', price: 249.99, category: 'electronics', imageId: 'electronics-4' },
  { id: 'prod_5', name: 'Classic T-Shirt', description: '100% cotton, available in all sizes.', price: 24.99, category: 'apparel', imageId: 'apparel-1' },
  { id: 'prod_6', name: 'Denim Jeans', description: 'Stylish and comfortable for everyday wear.', price: 79.99, category: 'apparel', imageId: 'apparel-2' },
  { id: 'prod_7', name: 'Running Sneakers', description: 'Lightweight and responsive for your runs.', price: 129.99, category: 'apparel', imageId: 'apparel-3' },
  { id: 'prod_8', name: 'Cozy Hoodie', description: 'A warm and soft fleece hoodie.', price: 59.99, category: 'apparel', imageId: 'apparel-4' },
  { id: 'prod_9', name: 'Galaxy Quest', description: 'A sci-fi adventure across the stars.', price: 14.99, category: 'books', imageId: 'books-1' },
  { id: 'prod_10', name: 'World Cuisine', description: 'A collection of recipes from every continent.', price: 34.99, category: 'books', imageId: 'books-2' },
  { id: 'prod_11', name: 'The Last Secret', description: 'A thrilling mystery novel.', price: 12.99, category: 'books', imageId: 'books-3' },
  { id: 'prod_12', name: 'Innovator\'s Journey', description: 'The biography of a tech pioneer.', price: 19.99, category: 'books', imageId: 'books-4' },
];

const categories: Category[] = [
  { id: 'cat_1', slug: 'electronics', name: 'Electronics' },
  { id: 'cat_2', slug: 'apparel', name: 'Apparel' },
  { id: 'cat_3', slug: 'books', name: 'Books' },
];

export function getAllProducts(): Product[] {
  return products;
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter(p => p.category === categorySlug);
}

export function getProductById(id: string): Product | undefined {
  return products.find(p => p.id === id);
}

export function getAllCategories(): Category[] {
    return categories;
}

export function getCategoryImage(categorySlug: string): string | undefined {
    const product = products.find(p => p.category === categorySlug);
    return product ? placeholderImages.find(img => img.id === product.imageId)?.imageUrl : undefined;
}

export function getImageUrl(imageId: string): string {
    const image = placeholderImages.find(img => img.id === imageId);
    return image ? image.imageUrl : 'https://picsum.photos/seed/error/600/400';
}
