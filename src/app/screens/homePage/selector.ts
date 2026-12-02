import { createSelector } from "@reduxjs/toolkit";
import { AppRootState } from "../../../lib/types/screen";

/** Selector — butun global state ichidan aynan kerakli bo'lakni ajratib beradi */
const selectHomePage = (state: AppRootState) => state.homePage;

export const retrievePopularProducts = createSelector(
  selectHomePage,
  (HomePage) => HomePage.popularProducts,
);

export const retrieveNewProducts = createSelector(
  selectHomePage,
  (HomePage) => HomePage.newProducts,
);

export const retrieveTopUsers = createSelector(
  selectHomePage,
  (HomePage) => HomePage.topUsers,
);

export const retrieveLatestReviews = createSelector(
  selectHomePage,
  (HomePage) => HomePage.latestReviews,
);
