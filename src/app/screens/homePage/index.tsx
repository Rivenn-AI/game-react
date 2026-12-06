import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { Dispatch } from "@reduxjs/toolkit";
import BestSellers from "./BestSellers";
import NewArrivals from "./NewArrivals";
import Guide from "./Guide";
import Testimonials from "./Testimonials";
import Tournaments from "./Tournaments";
import {
  setLatestReviews,
  setNewProducts,
  setPopularProducts,
  setTopUsers,
} from "./slice";
import { Product } from "../../../lib/types/product";
import { Member } from "../../../lib/types/member";
import { Review } from "../../../lib/types/review";
import { CartItem } from "../../../lib/types/search";
import ProductService from "../../services/ProductService";
import MemberService from "../../services/MemberService";
import ReviewService from "../../services/ReviewService";
import "../../../css/home.css";

/** REDUX SLICE & SELECTOR */
const actionDispatch = (dispatch: Dispatch) => ({
  setPopularProducts: (data: Product[]) => dispatch(setPopularProducts(data)),
  setNewProducts: (data: Product[]) => dispatch(setNewProducts(data)),
  setTopUsers: (data: Member[]) => dispatch(setTopUsers(data)),
  setLatestReviews: (data: Review[]) => dispatch(setLatestReviews(data)),
});

interface HomePageProps {
  onAdd: (item: CartItem) => void;
  compareItems: Product[];
  onCompareToggle: (item: Product) => void;
}

export default function HomePage(props: HomePageProps) {
  const { onAdd, compareItems, onCompareToggle } = props;
  const { setPopularProducts, setNewProducts, setTopUsers, setLatestReviews } =
    actionDispatch(useDispatch());

  /// *** 1 *** useEffect — komponent ishga tushdi
  useEffect(() => {
    const product = new ProductService();
    /// *** 2 *** Backend'dan ma'lumot olib kelish
    product
      .getProducts({
        page: 1,
        limit: 4,
        order: "productViews",
      })
      .then((data) => {
        /// *** 3 *** Dispatch orqali Redux action chaqirildi
        setPopularProducts(data);
      })
      .catch((err) => console.log(err));

    product
      .getProducts({
        page: 1,
        limit: 4,
        order: "createdAt",
      })
      .then((data) => setNewProducts(data))
      .catch((err) => console.log(err));

    const member = new MemberService();
    member
      .getTopUsers()
      .then((data) => setTopUsers(data))
      .catch((err) => console.log(err));

    const review = new ReviewService();
    review
      .getLatestReviews()
      .then((data) => setLatestReviews(data))
      .catch((err) => console.log(err));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="homepage">
      <BestSellers
        onAdd={onAdd}
        compareItems={compareItems}
        onCompareToggle={onCompareToggle}
      />
      <NewArrivals
        onAdd={onAdd}
        compareItems={compareItems}
        onCompareToggle={onCompareToggle}
      />
      <Guide />
      <Testimonials />
      <Tournaments />
    </div>
  );
}
