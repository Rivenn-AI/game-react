export enum OrderStatus {
  PAUSE = "PAUSE",
  PROCESS = "PROCESS",
  SHIPPED = "SHIPPED",
  FINISH = "FINISH",
  DELETE = "DELETE",
}

// Readable names of the order statuses for the admin
export const OrderStatusLabel: Record<OrderStatus, string> = {
  [OrderStatus.PAUSE]: "Unpaid",
  [OrderStatus.PROCESS]: "To ship",
  [OrderStatus.SHIPPED]: "Shipped",
  [OrderStatus.FINISH]: "Finished",
  [OrderStatus.DELETE]: "Cancelled",
};
