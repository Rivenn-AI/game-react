import { useEffect, useState } from "react";
import axios from "axios";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import HomePage from "./screens/homePage";
import ProductsPage from "./screens/productPage";
import OrdersPage from "./screens/orderPage";
import UserPage from "./screens/userPage";
import WishlistPage from "./screens/wishlistPage";
import ComparePage from "./screens/comparePage";
import BuildPage from "./screens/buildPage";
import PaymentPage from "./screens/paymentPage";
import PaymentSuccess from "./screens/paymentPage/PaymentSuccess";
import ResetPage from "./screens/resetPage";
import HelpPage from "./screens/helpPage";
import AdminPage from "./screens/adminPage";
import Navbar from "./components/headers/Navbar";
import Footer from "./components/footer";
import AuthenticationModal from "./components/auth";
import useBasket from "./hooks/useBasket";
import useCompare from "./hooks/useCompare";
import { useGlobals } from "./hooks/useGlobals";
import MemberService from "./services/MemberService";
import WishlistService from "./services/WishlistService";
import { setWishlist } from "./screens/wishlistPage/slice";
import {
  sweetErrorHandling,
  sweetTopSmallSuccessAlert,
} from "../lib/sweetAlert";
import "../css/app.css";
import "../css/navbar.css";
import "../css/footer.css";

function App() {
  const location = useLocation();
  const dispatch = useDispatch();
  const { authMember, setAuthMember } = useGlobals();
  const { cartItems, onAdd, onAddMany, onRemove, onDelete, onDeleteAll } =
    useBasket();
  const { compareItems, onCompareToggle, onCompareDeleteAll } = useCompare();
  const [signupOpen, setSignupOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);

  const productProps = { onAdd, compareItems, onCompareToggle };

  const handleLogout = async () => {
    try {
      await new MemberService().logout();
      await sweetTopSmallSuccessAlert("See you soon!", 900);
    } catch (err) {
      console.log(err);
    }
    setAuthMember(null);
    onDeleteAll();
  };

  useEffect(() => {
    const interceptor = axios.interceptors.response.use(
      (response) => response,
      (error) => {
        const status = error?.response?.status;
        if (
          (status === 401 || status === 403) &&
          localStorage.getItem("memberData")
        ) {
          setAuthMember(null);
          onDeleteAll();
          sweetErrorHandling(error);
        }
        return Promise.reject(error);
      },
    );
    return () => axios.interceptors.response.eject(interceptor);
  }, []);

  useEffect(() => {
    if (authMember) new MemberService().getMemberDetail().catch(() => {});
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);

  useEffect(() => {
    if (!authMember) {
      dispatch(setWishlist([]));
      return;
    }
    new WishlistService()
      .getMyWishlist()
      .then((data) => dispatch(setWishlist(data)))
      .catch((err) => console.log(err));
  }, [authMember?._id]);

  return (
    <>
      <Navbar
        cartItems={cartItems}
        onAdd={onAdd}
        onRemove={onRemove}
        onDelete={onDelete}
        onDeleteAll={onDeleteAll}
        compareItems={compareItems}
        setLoginOpen={setLoginOpen}
        onLogout={handleLogout}
      />

      <Routes>
        <Route path="/products/*" element={<ProductsPage {...productProps} />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/payment/success" element={<PaymentSuccess />} />
        <Route path="/payment/:orderId" element={<PaymentPage />} />
        <Route path="/member-page" element={<UserPage />} />
        <Route path="/wishlist" element={<WishlistPage {...productProps} />} />
        <Route
          path="/compare"
          element={
            <ComparePage
              {...productProps}
              onCompareDeleteAll={onCompareDeleteAll}
            />
          }
        />
        <Route
          path="/build"
          element={
            <BuildPage key={authMember?._id ?? "guest"} onAddMany={onAddMany} />
          }
        />
        <Route path="/admin/*" element={<AdminPage />} />
        <Route
          path="/reset-password"
          element={<ResetPage setLoginOpen={setLoginOpen} />}
        />
        <Route path="/help" element={<HelpPage />} />
        <Route
          path="/"
          element={
            <HomePage {...productProps} setSignupOpen={setSignupOpen} />
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Footer />

      <AuthenticationModal
        signupOpen={signupOpen}
        loginOpen={loginOpen}
        setSignupOpen={setSignupOpen}
        setLoginOpen={setLoginOpen}
      />
    </>
  );
}

export default App;
