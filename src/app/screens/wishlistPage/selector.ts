import { createSelector } from "@reduxjs/toolkit";
import { AppRootState } from "../../../lib/types/screen";

const selectWishlistPage = (state: AppRootState) => state.wishlistPage;

export const retrieveWishlist = createSelector(
  selectWishlistPage,
  (WishlistPage) => WishlistPage.wishlist,
);
