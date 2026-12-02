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

/** REDUX SLICE — action'larni dispatch qiluvchi funksiyalar */
const actionDispatch = (dispatch: Dispatch) => ({
  setPopularProducts: (data: Product[]) => dispatch(setPopularProducts(data)),
  setNewProducts: (data: Product[]) => dispatch(setNewProducts(data)),
  setTopUsers: (data: Member[]) => dispatch(setTopUsers(data)),
  setLatestReviews: (data: Review[]) => dispatch(setLatestReviews(data)),
});

interface HomePageProps {
  onAdd: (item: CartItem) => void;
}

export default function HomePage({ onAdd }: HomePageProps) {
  const { setPopularProducts, setNewProducts, setTopUsers, setLatestReviews } =
    actionDispatch(useDispatch());

  /**
   * 1. Komponent ochildi -> useEffect ishga tushdi
   * 2. Service backend'ga so'rov yuboradi
   * 3. Javob -> dispatch -> Redux store
   * 4. Bo'limlar (BestSellers, ...) selector orqali store'dan o'qiydi
   */
  useEffect(() => {
    const product = new ProductService();

    // Best Sellers — eng ko'p ko'rilganlar
    product
      .getProducts({ page: 1, limit: 4, order: "productViews" })
      .then(async (data) => {
        setPopularProducts(data);

        // "Loved by gamers" — mashhur mahsulotlarning sharhlarini yig'amiz
        const review = new ReviewService();
        const lists = await Promise.all(
          data.map((p) => review.getProductReviews(p._id).catch(() => [])),
        );
        const latest = lists
          .flat()
          .sort(
            (a, b) =>
              new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
          )
          .slice(0, 3);
        setLatestReviews(latest);
      })
      .catch((err) => console.log(err));

    // New Arrivals — eng yangilari
    product
      .getProducts({ page: 1, limit: 4, order: "createdAt" })
      .then((data) => setNewProducts(data))
      .catch((err) => console.log(err));

    // Top Gamers — eng ko'p ball to'plaganlar
    const member = new MemberService();
    member
      .getTopUsers()
      .then((data) => setTopUsers(data))
      .catch((err) => console.log(err));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="homepage">
      <BestSellers onAdd={onAdd} />
      <NewArrivals onAdd={onAdd} />
      <Guide />
      <Testimonials />
      <Tournaments />
    </div>
  );
}
