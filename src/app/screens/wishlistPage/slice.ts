import { createSlice } from "@reduxjs/toolkit";
import { WishlistPageState } from "../../../lib/types/screen";

const initialState: WishlistPageState = {
  wishlist: [],
};

const wishlistPageSlice = createSlice({
  name: "wishlistPage",
  initialState,
  reducers: {
    setWishlist: (state, action) => {
      state.wishlist = action.payload;
    },
  },
});

export const { setWishlist } = wishlistPageSlice.actions;

const WishlistPageReducer = wishlistPageSlice.reducer;
export default WishlistPageReducer;
