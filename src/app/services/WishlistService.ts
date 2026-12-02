import axios from "axios";
import { serverApi } from "../../lib/config";
import { WishlistItem, WishlistToggleResult } from "../../lib/types/wishlist";

class WishlistService {
  private readonly path: string;

  constructor() {
    this.path = serverApi;
  }

  /** POST /wishlist/toggle — body: { productId }, javob: { liked: boolean } */
  public async toggleWishlist(productId: string): Promise<WishlistToggleResult> {
    try {
      const url = `${this.path}/wishlist/toggle`;
      const result = await axios.post(
        url,
        { productId },
        { withCredentials: true },
      );
      return result.data;
    } catch (err) {
      console.log("Error, toggleWishlist:", err);
      throw err;
    }
  }

  /** GET /wishlist/all — productId ichida to'liq Product keladi (populate) */
  public async getMyWishlist(): Promise<WishlistItem[]> {
    try {
      const url = `${this.path}/wishlist/all`;
      const result = await axios.get(url, { withCredentials: true });
      return result.data;
    } catch (err) {
      console.log("Error, getMyWishlist:", err);
      throw err;
    }
  }
}

export default WishlistService;
