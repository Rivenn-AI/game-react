export interface Notification {
  _id: string;
  memberId: string;
  orderId: string;
  message: string;
  isRead: boolean;
  createdAt: string;
  updatedAt: string;
}
