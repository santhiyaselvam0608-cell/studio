export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  imageId: string;
};

export type Category = {
  id: string;
  slug: string;
  name: string;
};

export type CartItem = Product & {
  quantity: number;
};
