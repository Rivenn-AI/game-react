import axios from "axios";
import { serverApi } from "../../lib/config";
import { Notification } from "../../lib/types/notification";

class NotificationService {
  private readonly path: string;

  constructor() {
    this.path = serverApi;
  }

  /** Buyurtma jo'natilganda admin tomonidan yaratilgan xabarlar */
  public async getMyNotifications(): Promise<Notification[]> {
    try {
      const url = `${this.path}/notification/all`;
      const result = await axios.get(url, { withCredentials: true });
      console.log("getMyNotifications", result);

      return result.data;
    } catch (err) {
      console.log("Error, getMyNotifications", err);
      throw err;
    }
  }

  /** Hammasini o'qilgan deb belgilaydi — javob: { read: true } */
  public async readMyNotifications(): Promise<boolean> {
    try {
      const url = `${this.path}/notification/read`;
      const result = await axios.post(url, {}, { withCredentials: true });
      console.log("readMyNotifications", result);

      return result.data.read;
    } catch (err) {
      console.log("Error, readMyNotifications", err);
      throw err;
    }
  }
}

export default NotificationService;
