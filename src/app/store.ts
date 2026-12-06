import { configureStore } from "@reduxjs/toolkit";
import HomePageReducer from "./screens/homePage/slice";
import ProductsPageReducer from "./screens/productPage/slice";
import OrdersPageReducer from "./screens/orderPage/slice";
import WishlistPageReducer from "./screens/wishlistPage/slice";

export const store = configureStore({
  reducer: {
    homePage: HomePageReducer,
    productsPage: ProductsPageReducer,
    ordersPage: OrdersPageReducer,
    wishlistPage: WishlistPageReducer,
  },
});
