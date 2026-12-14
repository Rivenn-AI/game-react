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
  orderPcDiscount?: number;
  orderFirstDiscount?: number;
  orderStatus: OrderStatus;
  memberId: string;
  createdAt: string;
  updatedAt: string;
  orderItems: OrderItem[];
  productData: Product[];
}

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

export interface PaymentInfo {
  clientKey: string | null;
  orderName: string;
  orderTotal: number;
  amount: number;
}

export interface PaymentInput {
  paymentKey: string;
  tossOrderId: string;
  amount: number;
}
