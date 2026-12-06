import { AppRootState } from "../../../lib/types/screen";

export const retrievePausedOrders = (state: AppRootState) =>
  state.ordersPage.pausedOrders;

export const retrieveProcessOrders = (state: AppRootState) =>
  state.ordersPage.processOrders;

export const retrieveShippedOrders = (state: AppRootState) =>
  state.ordersPage.shippedOrders;

export const retrieveFinishedOrders = (state: AppRootState) =>
  state.ordersPage.finishedOrders;
