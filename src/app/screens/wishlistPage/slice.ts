import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { WishlistPageState } from "../../../lib/types/screen";
import { WishlistItem } from "../../../lib/types/wishlist";

const initialState: WishlistPageState = {
  wishlist: [],
};

const wishlistPageSlice = createSlice({
  name: "wishlistPage",
  initialState,
  reducers: {
    setWishlist: (state, action: PayloadAction<WishlistItem[]>) => {
      state.wishlist = action.payload;
    },
  },
});

export const { setWishlist } = wishlistPageSlice.actions;

const WishlistPageReducer = wishlistPageSlice.reducer;
export default WishlistPageReducer;
