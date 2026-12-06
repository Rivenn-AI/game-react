import { Route, Routes } from "react-router-dom";
import ChosenProduct from "./ChosenProduct";
import Products from "./Products";
import { CartItem } from "../../../lib/types/search";
import { Product } from "../../../lib/types/product";
import "../../../css/products.css";

interface ProductsPageProps {
  onAdd: (item: CartItem) => void;
  compareItems: Product[];
  onCompareToggle: (item: Product) => void;
}

/**
 * Ichki routing (Burak'dagi useRouteMatch + Switch o'rniga — React Router v7):
 *   /products            -> Products (ro'yxat)
 *   /products/:productId -> ChosenProduct (bitta mahsulot)
 */
export default function ProductsPage(props: ProductsPageProps) {
  const { onAdd, compareItems, onCompareToggle } = props;

  return (
    <div className="products-page">
      <Routes>
        <Route
          path=":productId"
          element={
            <ChosenProduct
              onAdd={onAdd}
              compareItems={compareItems}
              onCompareToggle={onCompareToggle}
            />
          }
        />
        <Route
          index
          element={
            <Products
              onAdd={onAdd}
              compareItems={compareItems}
              onCompareToggle={onCompareToggle}
            />
          }
        />
      </Routes>
    </div>
  );
}
