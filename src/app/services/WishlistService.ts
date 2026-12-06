import axios from "axios";
import { serverApi } from "../../lib/config";
import { Wishlist } from "../../lib/types/wishlist";

class WishlistService {
  private readonly path: string;

  constructor() {
    this.path = serverApi;
  }

  /** Like / Unlike — javob: { liked: boolean } */
  public async toggleWishlist(productId: string): Promise<boolean> {
    try {
      const url = `${this.path}/wishlist/toggle`;
      const result = await axios.post(
        url,
        { productId: productId },
        { withCredentials: true },
      );
      console.log("toggleWishlist", result);

      return result.data.liked;
    } catch (err) {
      console.log("Error, toggleWishlist", err);
      throw err;
    }
  }

  public async getMyWishlist(): Promise<Wishlist[]> {
    try {
      const url = `${this.path}/wishlist/all`;
      const result = await axios.get(url, { withCredentials: true });
      console.log("getMyWishlist", result);

      return result.data;
    } catch (err) {
      console.log("Error, getMyWishlist", err);
      throw err;
    }
  }
}

export default WishlistService;
