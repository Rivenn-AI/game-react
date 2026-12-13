import { Member } from "./member";
import { Order } from "./order";
import { Product } from "./product";

export interface Dashboard {
  salesTotal: number;
  salesCount: number;
  toShipCount: number;
  unpaidCount: number;
  userCount: number;
  lowStock: Product[];
}

export interface AdminOrder extends Order {
  memberData?: Member; // missing when the customer was removed
}

// The text fields of the product form. Inputs always give strings
export interface ProductFormInput {
  productName: string;
  productStatus: string;
  productCollection: string;
  productBrand: string;
  productPrice: string;
  productDiscount: string;
  productLeftCount: string;
  productDesc: string;
  componentType: string;
  socket: string;
  ramType: string;
  wattage: string;
}
