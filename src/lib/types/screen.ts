/** REACT APP STATE — Redux store'ning to'liq shakli */

import { Member } from "./member";
import { Order } from "./order";
import { Product } from "./product";
import { Review } from "./review";
import { WishlistItem } from "./wishlist";

export interface AppRootState {
  homePage: HomePageState;
  productsPage: ProductsPageState;
  ordersPage: OrdersPageState;
  wishlistPage: WishlistPageState;
}

/** HOME PAGE */
export interface HomePageState {
  popularProducts: Product[];
  newProducts: Product[];
  topUsers: Member[];
  latestReviews: Review[];
}

/** PRODUCTS PAGE */
export interface ProductsPageState {
  store: Member | null;
  chosenProduct: Product | null;
  products: Product[];
  reviews: Review[];
}

/** ORDERS PAGE */
export interface OrdersPageState {
  pausedOrders: Order[];
  processOrders: Order[];
  shippedOrders: Order[];
  finishedOrders: Order[];
}

/** WISHLIST PAGE */
export interface WishlistPageState {
  wishlist: WishlistItem[];
}
