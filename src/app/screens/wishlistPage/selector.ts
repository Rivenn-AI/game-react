import { createSelector } from "reselect";
import { AppRootState } from "../../../lib/types/screen";

const selectWishlistPage = (state: AppRootState) => state.wishlistPage;

export const retrieveWishlist = createSelector(
  selectWishlistPage,
  (WishlistPage) => WishlistPage.wishlist,
);
