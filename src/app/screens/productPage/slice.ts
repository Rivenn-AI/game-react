import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ProductsPageState } from "../../../lib/types/screen";
import { Member } from "../../../lib/types/member";
import { Product } from "../../../lib/types/product";
import { Review } from "../../../lib/types/review";

const initialState: ProductsPageState = {
  store: null,
  chosenProduct: null,
  products: [],
  reviews: [],
};

const productsPageSlice = createSlice({
  name: "productsPage",
  initialState,
  reducers: {
    setStore: (state, action: PayloadAction<Member | null>) => {
      state.store = action.payload;
    },
    setChosenProduct: (state, action: PayloadAction<Product | null>) => {
      state.chosenProduct = action.payload;
    },
    setProducts: (state, action: PayloadAction<Product[]>) => {
      state.products = action.payload;
    },
    setReviews: (state, action: PayloadAction<Review[]>) => {
      state.reviews = action.payload;
    },
  },
});

export const { setStore, setChosenProduct, setProducts, setReviews } =
  productsPageSlice.actions;

const ProductsPageReducer = productsPageSlice.reducer;
export default ProductsPageReducer;
