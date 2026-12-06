import { AppRootState } from "../../../lib/types/screen";

export const retrieveWishlist = (state: AppRootState) =>
  state.wishlistPage.wishlist;
