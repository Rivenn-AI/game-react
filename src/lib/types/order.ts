import { OrderStatus } from "../enums/order.enum";
import { Product } from "./product";

export interface OrderItemInput {
  itemQuantity: number;
  productId: string;
}

export interface OrderItem {
  _id: string;
  itemQuantity: number;
  itemPrice: number;
  orderId: string;
  productId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Order {
  _id: string;
  orderTotal: number;
  orderDelivery: number;
  orderPcDiscount?: number; // missing in old orders
  orderFirstDiscount?: number;
  orderStatus: OrderStatus;
  memberId: string;
  createdAt: string;
  updatedAt: string;
  /** Backend aggregate ($lookup) orqali qo'shiladi */
  orderItems: OrderItem[];
  productData: Product[];
}

// The price of the cart, counted by the backend
export interface OrderPrice {
  itemsTotal: number;
  orderPcDiscount: number;
  orderFirstDiscount: number;
  orderDelivery: number;
  orderTotal: number;
}

export interface OrderInquiry {
  page: number;
  limit: number;
  orderStatus: OrderStatus;
}

export interface OrderUpdateInput {
  orderId: string;
  orderStatus: OrderStatus;
}
