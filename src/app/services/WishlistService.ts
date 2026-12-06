import axios from "axios";
import { serverApi } from "../../lib/config";
import { Wishlist } from "../../lib/types/wishlist";

class WishlistService {
  // Like / unlike. The answer is { liked: boolean }
  public async toggleWishlist(productId: string): Promise<boolean> {
    const result = await axios.post(
      `${serverApi}/wishlist/toggle`,
      { productId: productId },
      { withCredentials: true },
    );
    return result.data.liked;
  }

  public async getMyWishlist(): Promise<Wishlist[]> {
    const result = await axios.get(`${serverApi}/wishlist/all`, {
      withCredentials: true,
    });
    return result.data;
  }
}

export default WishlistService;
