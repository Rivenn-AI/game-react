import { Product } from "./product";

// One product in the cart (saved in localStorage "cartData")
export interface CartItem {
  _id: string;
  quantity: number;
  name: string;
  price: number;
  image: string;
  stock?: number; // pieces left in the shop; missing in carts saved before
}

// Cart and compare actions that every page with product cards receives
export interface ProductActions {
  onAdd: (item: CartItem) => boolean; // false when there is no more in stock
  compareItems: Product[];
  onCompareToggle: (item: Product) => void;
}
