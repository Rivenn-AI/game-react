import { AppRootState } from "../../../lib/types/screen";

export const retrieveStore = (state: AppRootState) => state.productsPage.store;

export const retrieveChosenProduct = (state: AppRootState) =>
  state.productsPage.chosenProduct;

export const retrieveProducts = (state: AppRootState) =>
  state.productsPage.products;

export const retrieveReviews = (state: AppRootState) =>
  state.productsPage.reviews;
