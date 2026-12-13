import axios from "axios";
import { serverApi } from "../../lib/config";
import {
  Order,
  OrderInquiry,
  OrderItemInput,
  OrderUpdateInput,
} from "../../lib/types/order";
import { CartItem } from "../../lib/types/cart";

class OrderService {
  // The backend takes the price from the database
  public async createOrder(cartItems: CartItem[]): Promise<Order> {
    const orderItems: OrderItemInput[] = cartItems.map((item) => ({
      itemQuantity: item.quantity,
      productId: item._id,
    }));

    const result = await axios.post(`${serverApi}/order/create`, orderItems, {
      withCredentials: true,
    });
    return result.data;
  }

  public async updateOrder(input: OrderUpdateInput): Promise<Order> {
    const result = await axios.post(`${serverApi}/order/update`, input, {
      withCredentials: true,
    });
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
