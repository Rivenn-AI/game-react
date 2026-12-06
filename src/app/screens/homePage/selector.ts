import { AppRootState } from "../../../lib/types/screen";

export const retrievePopularProducts = (state: AppRootState) =>
  state.homePage.popularProducts;

export const retrieveNewProducts = (state: AppRootState) =>
  state.homePage.newProducts;

export const retrieveTopUsers = (state: AppRootState) =>
  state.homePage.topUsers;
