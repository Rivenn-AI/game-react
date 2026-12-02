import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { HomePageState } from "../../../lib/types/screen";
import { Product } from "../../../lib/types/product";
import { Member } from "../../../lib/types/member";
import { Review } from "../../../lib/types/review";

const initialState: HomePageState = {
  popularProducts: [],
  newProducts: [],
  topUsers: [],
  latestReviews: [],
};

const homePageSlice = createSlice({
  name: "homePage",
  initialState,
  reducers: {
    setPopularProducts: (state, action: PayloadAction<Product[]>) => {
      state.popularProducts = action.payload;
    },
    setNewProducts: (state, action: PayloadAction<Product[]>) => {
      state.newProducts = action.payload;
    },
    setTopUsers: (state, action: PayloadAction<Member[]>) => {
      state.topUsers = action.payload;
    },
    setLatestReviews: (state, action: PayloadAction<Review[]>) => {
      state.latestReviews = action.payload;
    },
  },
});

export const {
  setPopularProducts,
  setNewProducts,
  setTopUsers,
  setLatestReviews,
} = homePageSlice.actions;

const HomePageReducer = homePageSlice.reducer;
export default HomePageReducer;
