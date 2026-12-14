import { Product } from "./product";

export interface CartItem {
  _id: string;
  quantity: number;
  name: string;
  price: number;
  image: string;
  stock?: number;
}

export interface ProductActions {
  onAdd: (item: CartItem) => boolean;
  compareItems: Product[];
  onCompareToggle: (item: Product) => void;
}
