import { Route, Routes } from "react-router-dom";
import ChosenProduct from "./ChosenProduct";
import Products from "./Products";
import { ProductActions } from "../../../lib/types/cart";
import "../../../css/products.css";

// /products            -> Products (list)
// /products/:productId -> ChosenProduct (one product)
export default function ProductsPage(props: ProductActions) {
  return (
    <div className="products-page">
      <Routes>
        <Route path=":productId" element={<ChosenProduct {...props} />} />
        <Route index element={<Products {...props} />} />
      </Routes>
    </div>
  );
}
