import { configureStore } from "@reduxjs/toolkit";
import HomePageReducer from "./screens/homePage/slice";
import ProductsPageReducer from "./screens/productPage/slice";
import OrdersPageReducer from "./screens/orderPage/slice";
import WishlistPageReducer from "./screens/wishlistPage/slice";

// Redux DevTools configureStore ichida avtomatik yoqilgan —
// brauzerda "Redux DevTools" kengaytmasi orqali har bir action'ni ko'rish mumkin.
export const store = configureStore({
  reducer: {
    homePage: HomePageReducer,
    productsPage: ProductsPageReducer,
    ordersPage: OrdersPageReducer,
    wishlistPage: WishlistPageReducer,
  },
});

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
