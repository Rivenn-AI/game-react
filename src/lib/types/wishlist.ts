import { Product } from "./product";

/** Backend .populate("productId") qiladi — productId to'liq Product bo'lib keladi */
export interface WishlistItem {
  _id: string;
  memberId: string;
  productId: Product | null; // mahsulot o'chirilgan bo'lsa null
  createdAt: string;
  updatedAt: string;
}

export interface WishlistToggleResult {
  liked: boolean;
}
