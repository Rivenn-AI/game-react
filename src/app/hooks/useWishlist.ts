import { useDispatch, useSelector } from "react-redux";
import { setWishlist } from "../screens/wishlistPage/slice";
import { retrieveWishlist } from "../screens/wishlistPage/selector";
import WishlistService from "../services/WishlistService";
import { useGlobals } from "./useGlobals";
import { Messages } from "../../lib/config";
import { sweetErrorHandling } from "../../lib/sweetAlert";

// Heart (like) button logic, shared by the product card and the product page
const useWishlist = () => {
  const dispatch = useDispatch();
  const wishlist = useSelector(retrieveWishlist);
  const { authMember } = useGlobals();

  const isLiked = (productId: string) =>
    wishlist.some((item) => item.productId === productId);

  const toggleLike = async (productId: string) => {
    try {
      if (!authMember) throw new Error(Messages.error2);

      const wishlistService = new WishlistService();
      await wishlistService.toggleWishlist(productId);
      const data = await wishlistService.getMyWishlist();
      dispatch(setWishlist(data));
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err);
    }
  };

  return { isLiked, toggleLike };
};

export default useWishlist;
