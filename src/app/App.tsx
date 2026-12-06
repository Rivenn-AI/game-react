import React, { useEffect, useState } from "react";
import axios from "axios";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import { Dispatch } from "@reduxjs/toolkit";
import HomePage from "./screens/homePage";
import ProductsPage from "./screens/productPage";
import OrdersPage from "./screens/orderPage";
import UserPage from "./screens/userPage";
import WishlistPage from "./screens/wishlistPage";
import ComparePage from "./screens/comparePage";
import HelpPage from "./screens/helpPage";
import HomeNavbar from "./components/headers/HomeNavbar";
import OtherNavbar from "./components/headers/OtherNavbar";
import Footer from "./components/footer";
import AuthenticationModal from "./components/auth";
import useBasket from "./hooks/useBasket";
import useCompare from "./hooks/useCompare";
import { useGlobals } from "./hooks/useGlobals";
import MemberService from "./services/MemberService";
import WishlistService from "./services/WishlistService";
import { setWishlist } from "./screens/wishlistPage/slice";
import { Wishlist } from "../lib/types/wishlist";
import {
  sweetErrorHandling,
  sweetTopSmallSuccessAlert,
} from "../lib/sweetAlert";
import "../css/app.css";
import "../css/navbar.css";
import "../css/footer.css";

/** REDUX SLICE */
const actionDispatch = (dispatch: Dispatch) => ({
  setWishlist: (data: Wishlist[]) => dispatch(setWishlist(data)),
});

function App() {
  const location = useLocation();
  const { authMember, setAuthMember } = useGlobals();
  const { cartItems, onAdd, onRemove, onDelete, onDeleteAll } = useBasket();
  const { compareItems, onCompareToggle, onCompareDeleteAll } = useCompare();
  const { setWishlist } = actionDispatch(useDispatch());

  /////////////////////////////////////// LOGIN VA SIGNUP
  const [signupOpen, setSignupOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false); // tugma bosilsa true bo'ladi

  const handleSignupClose = () => {
    setSignupOpen(false);
  };
  const handleLoginClose = () => {
    setLoginOpen(false);
  };

  /////////////////////////////////////// AUTHENTICATION (avatar menyusi)
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const handleLogoutClick = (e: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(e.currentTarget);
  };

  const handleCloseLogout = () => setAnchorEl(null);

  const handleLogoutRequest = async () => {
    try {
      const member = new MemberService();
      await member.logout();

      await sweetTopSmallSuccessAlert("See you soon!", 900);
      setAuthMember(null);
      onDeleteAll(); // savat localStorage'da — keyingi foydalanuvchiga o'tib qolmasin
    } catch (err) {
      console.log(err);
      // Token eskirgan bo'lsa backend 401 qaytaradi — baribir frontend'dan chiqaramiz
      setAuthMember(null);
      onDeleteAll();
    }
  };

  /////////////////////////////////////// BLOCK / TOKEN ESKIRISHI
  // Har qanday so'rovga backend 401 (NOT_AUTHENTICATED) yoki 403 (BLOCKED_USER)
  // qaytarsa va foydalanuvchi frontend'da hali "login" bo'lib turgan bo'lsa —
  // darhol chiqarib yuboramiz. (Login oynasidagi "wrong password" 401 bunga
  // tushmaydi, chunki u paytda memberData yo'q.)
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
          setAnchorEl(null);
          onDeleteAll();
          sweetErrorHandling(error).then();
        }
        return Promise.reject(error);
      },
    );
    return () => axios.interceptors.response.eject(interceptor);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sahifa almashganda statusni tekshiramiz: bloklangan bo'lsa interceptor chiqaradi
  useEffect(() => {
    if (!authMember) return;
    new MemberService().getMemberDetail().catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  /////////////////////////////////////// WISHLIST (yurakchalar uchun)
  // Login holati o'zgarganda sevimlilar ro'yxatini Redux'ga yuklaymiz
  useEffect(() => {
    if (!authMember) {
      setWishlist([]);
      return;
    }
    const wishlist = new WishlistService();
    wishlist
      .getMyWishlist()
      .then((data) => setWishlist(data))
      .catch((err) => console.log(err));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authMember?._id]);

  // Sahifa almashganda tepaga qaytish
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [location.pathname]);

  return (
    <>
      {location.pathname === "/" ? (
        <HomeNavbar
          cartItems={cartItems}
          onAdd={onAdd}
          onRemove={onRemove}
          onDelete={onDelete}
          onDeleteAll={onDeleteAll}
          compareItems={compareItems}
          setSignupOpen={setSignupOpen}
          setLoginOpen={setLoginOpen}
          anchorEl={anchorEl}
          handleLogoutClick={handleLogoutClick}
          handleCloseLogout={handleCloseLogout}
          handleLogoutRequest={handleLogoutRequest}
        />
      ) : (
        <OtherNavbar
          cartItems={cartItems}
          onAdd={onAdd}
          onRemove={onRemove}
          onDelete={onDelete}
          onDeleteAll={onDeleteAll}
          compareItems={compareItems}
          setSignupOpen={setSignupOpen}
          setLoginOpen={setLoginOpen}
          anchorEl={anchorEl}
          handleLogoutClick={handleLogoutClick}
          handleCloseLogout={handleCloseLogout}
          handleLogoutRequest={handleLogoutRequest}
        />
      )}

      <Routes>
        <Route
          path="/products/*"
          element={
            <ProductsPage
              onAdd={onAdd}
              compareItems={compareItems}
              onCompareToggle={onCompareToggle}
            />
          }
        />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/member-page" element={<UserPage />} />
        <Route
          path="/wishlist"
          element={
            <WishlistPage
              onAdd={onAdd}
              compareItems={compareItems}
              onCompareToggle={onCompareToggle}
            />
          }
        />
        <Route
          path="/compare"
          element={
            <ComparePage
              onAdd={onAdd}
              compareItems={compareItems}
              onCompareToggle={onCompareToggle}
              onCompareDeleteAll={onCompareDeleteAll}
            />
          }
        />
        <Route path="/help" element={<HelpPage />} />
        <Route
          path="/"
          element={
            <HomePage
              onAdd={onAdd}
              compareItems={compareItems}
              onCompareToggle={onCompareToggle}
            />
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Footer />

      <AuthenticationModal
        signupOpen={signupOpen}
        loginOpen={loginOpen}
        handleSignupClose={handleSignupClose}
        handleLoginClose={handleLoginClose}
        setSignupOpen={setSignupOpen}
        setLoginOpen={setLoginOpen}
      />
    </>
  );
}

export default App;
