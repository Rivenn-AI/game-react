import { Product } from "./product";

// One product in the cart (saved in localStorage "cartData")
export interface CartItem {
  _id: string;
  quantity: number;
  name: string;
  price: number;
  image: string;
}

// Cart and compare actions that every page with product cards receives
export interface ProductActions {
  onAdd: (item: CartItem) => void;
  compareItems: Product[];
  onCompareToggle: (item: Product) => void;
}
