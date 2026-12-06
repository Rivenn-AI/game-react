import { Product } from "./product";

export interface Wishlist {
  _id: string;
  memberId: string;
  productId: string;
  createdAt: Date;
  updatedAt: Date;
  /** Backend aggregate ($lookup) orqali qo'shiladi **/
  productData: Product;
}
