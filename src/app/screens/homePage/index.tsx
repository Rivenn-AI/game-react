import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Hero from "./Hero";
import ProductSection from "./ProductSection";
import Guide from "./Guide";
import Tournaments from "./Tournaments";
import { setNewProducts, setPopularProducts, setTopUsers } from "./slice";
import { retrieveNewProducts, retrievePopularProducts } from "./selector";
import { ProductActions } from "../../../lib/types/cart";
import ProductService from "../../services/ProductService";
import MemberService from "../../services/MemberService";
import "../../../css/home.css";

interface HomePageProps extends ProductActions {
  setSignupOpen: (isOpen: boolean) => void;
}

export default function HomePage(allProps: HomePageProps) {
  const { setSignupOpen, ...props } = allProps;
  const dispatch = useDispatch();
  const popularProducts = useSelector(retrievePopularProducts);
  const newProducts = useSelector(retrieveNewProducts);

  useEffect(() => {
    const product = new ProductService();
    product
      .getProducts({ page: 1, limit: 4, order: "productViews" })
      .then((data) => dispatch(setPopularProducts(data)))
      .catch((err) => console.log(err));

    product
      .getProducts({ page: 1, limit: 4, order: "createdAt" })
      .then((data) => dispatch(setNewProducts(data)))
      .catch((err) => console.log(err));

    new MemberService()
      .getTopUsers()
      .then((data) => dispatch(setTopUsers(data)))
      .catch((err) => console.log(err));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="homepage">
      <Hero setSignupOpen={setSignupOpen} />
      <ProductSection
        title="Best sellers"
        seeAllLink="/products?order=productViews"
        emptyText="Best sellers are not available yet"
        products={popularProducts}
        {...props}
      />
      <ProductSection
        title="New arrivals"
        seeAllLink="/products"
        emptyText="New products are not available yet"
        products={newProducts}
        {...props}
      />
      <Guide />
      <Tournaments />
    </div>
  );
}
