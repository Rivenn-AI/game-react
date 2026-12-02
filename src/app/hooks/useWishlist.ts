import { Messages } from "../../lib/config";
import { sweetErrorHandling } from "../../lib/sweetAlert";
import WishlistService from "../services/WishlistService";
import { useGlobals } from "./useGlobals";

/** Kartadagi yurakcha uchun: mahsulot yoqtirilganmi va uni qo'shish/olib tashlash */
const useWishlist = () => {
  const { authMember, wishlistIds, setWishlistIds } = useGlobals();

  const isLiked = (productId: string) => wishlistIds.includes(productId);

  const toggleWishlist = async (productId: string): Promise<boolean | null> => {
    try {
      if (!authMember) throw new Error(Messages.error2);
      const wishlist = new WishlistService();
      const { liked } = await wishlist.toggleWishlist(productId);

      setWishlistIds(
        liked
          ? [...wishlistIds.filter((id) => id !== productId), productId]
          : wishlistIds.filter((id) => id !== productId),
      );
      return liked;
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err);
      return null;
    }
  };

  return { isLiked, toggleWishlist };
};

export default useWishlist;
