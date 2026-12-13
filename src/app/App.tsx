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

  // Props shared by every page that shows product cards
  const productProps = { onAdd, compareItems, onCompareToggle };

  // The cart is cleared too, so the next user does not get it
  const handleLogout = async () => {
    try {
      await new MemberService().logout();
      await sweetTopSmallSuccessAlert("See you soon!", 900);
    } catch (err) {
      // An expired token gives 401, but we still log out on the frontend
      console.log(err);
    }
    setAuthMember(null);
    onDeleteAll();
  };

  // If any request returns 401 (not authenticated) or 403 (blocked) while the
  // user is logged in, log them out right away. A wrong password on the login
  // form also returns 401, but then there is no memberData yet.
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // On every page change check the member status (a blocked user is logged out by the interceptor)
  useEffect(() => {
    if (authMember) new MemberService().getMemberDetail().catch(() => {});
    // "instant": a smooth scroll stops halfway when the new page is loading
    window.scrollTo({ top: 0, behavior: "instant" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  // Load the wishlist (for the hearts on product cards) when the member changes
  useEffect(() => {
    if (!authMember) {
      dispatch(setWishlist([]));
      return;
    }
    new WishlistService()
      .getMyWishlist()
      .then((data) => dispatch(setWishlist(data)))
      .catch((err) => console.log(err));
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
        <Route path="/build" element={<BuildPage onAddMany={onAddMany} />} />
        <Route path="/admin/*" element={<AdminPage />} />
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
