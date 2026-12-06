import axios from "axios";
import { serverApi } from "../../lib/config";
import { Notification } from "../../lib/types/notification";

class NotificationService {
  public async getMyNotifications(): Promise<Notification[]> {
    const result = await axios.get(`${serverApi}/notification/all`, {
      withCredentials: true,
    });
    return result.data;
  }

  // Marks all notifications as read
  public async readMyNotifications(): Promise<boolean> {
    const result = await axios.post(
      `${serverApi}/notification/read`,
      {},
      { withCredentials: true },
    );
    return result.data.read;
  }
}

export default NotificationService;
