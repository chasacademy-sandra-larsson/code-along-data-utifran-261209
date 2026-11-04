export type Category = 'dryck' | 'bröd' | 'mat';

export type Product = {
  id: string;
  name: string;
  price: number;
  category: Category;
};
