import { Route, Routes } from "react-router-dom";
import ChosenProduct from "./ChosenProduct";
import Products from "./Products";
import { CartItem } from "../../../lib/types/search";
import "../../../css/products.css";

interface ProductsPageProps {
  onAdd: (item: CartItem) => void;
}

/**
 * Ichki routing (Burak'dagi useRouteMatch o'rniga — React Router v7 nested routes):
 *   /products            -> Products (ro'yxat)
 *   /products/:productId -> ChosenProduct (bitta mahsulot)
 */
export default function ProductsPage({ onAdd }: ProductsPageProps) {
  return (
    <div className="products-page">
      <Routes>
        <Route path=":productId" element={<ChosenProduct onAdd={onAdd} />} />
        <Route index element={<Products onAdd={onAdd} />} />
      </Routes>
    </div>
  );
}
