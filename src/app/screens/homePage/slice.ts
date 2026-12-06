import { createSlice } from "@reduxjs/toolkit";
import { HomePageState } from "../../../lib/types/screen";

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
    setPopularProducts: (state, action) => {
      state.popularProducts = action.payload;
      /// *** 4 *** Ma'lumot endi global Redux Store'da!
    },
    setNewProducts: (state, action) => {
      state.newProducts = action.payload;
    },
    setTopUsers: (state, action) => {
      state.topUsers = action.payload;
    },
    setLatestReviews: (state, action) => {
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
