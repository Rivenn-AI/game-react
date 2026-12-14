import axios from "axios";
import { serverApi } from "../../lib/config";
import {
  Order,
  OrderInquiry,
  OrderItemInput,
  OrderPrice,
  OrderUpdateInput,
  PaymentInfo,
  PaymentInput,
} from "../../lib/types/order";
import { CartItem } from "../../lib/types/cart";

class OrderService {
  public async getOrderPrice(cartItems: CartItem[]): Promise<OrderPrice> {
    const result = await axios.post(
      `${serverApi}/order/price`,
      this.toOrderItems(cartItems),
      { withCredentials: true },
    );
    return result.data;
  }

  public async createOrder(cartItems: CartItem[]): Promise<Order> {
    const result = await axios.post(
      `${serverApi}/order/create`,
      this.toOrderItems(cartItems),
      { withCredentials: true },
    );
    return result.data;
  }

  private toOrderItems(cartItems: CartItem[]): OrderItemInput[] {
    return cartItems.map((item) => ({
      itemQuantity: item.quantity,
      productId: item._id,
    }));
  }

  public async updateOrder(input: OrderUpdateInput): Promise<Order> {
    const result = await axios.post(`${serverApi}/order/update`, input, {
      withCredentials: true,
    });
    return result.data;
  }

  public async startPayment(orderId: string): Promise<PaymentInfo> {
    const result = await axios.post(
      `${serverApi}/order/payment/start`,
      { orderId },
      { withCredentials: true },
    );
    return result.data;
  }

  public async confirmPayment(input: PaymentInput): Promise<Order> {
    const result = await axios.post(
      `${serverApi}/order/payment/confirm`,
      input,
      { withCredentials: true },
    );
    return result.data;
  }

  public async getMyOrders(input: OrderInquiry): Promise<Order[]> {
    const query = `?page=${input.page}&limit=${input.limit}&orderStatus=${input.orderStatus}`;
    const result = await axios.get(`${serverApi}/order/all${query}`, {
      withCredentials: true,
    });
    return result.data;
  }
}

export default OrderService;
