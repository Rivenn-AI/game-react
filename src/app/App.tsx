import React, { useEffect, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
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
import { useGlobals } from "./hooks/useGlobals";
import MemberService from "./services/MemberService";
import WishlistService from "./services/WishlistService";
import { sweetErrorHandling, sweetTopSmallSuccessAlert } from "../lib/sweetAlert";
import { NavbarProps } from "./components/headers/NavMenu";
import "../css/app.css";
import "../css/navbar.css";
import "../css/footer.css";

function App() {
  const location = useLocation();
  const { authMember, setAuthMember, setWishlistIds } = useGlobals();
  const { cartItems, onAdd, onRemove, onDelete, onDeleteAll } = useBasket();

  /** LOGIN VA SIGNUP MODAL */
  const [signupOpen, setSignupOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const handleSignupClose = () => setSignupOpen(false);
  const handleLoginClose = () => setLoginOpen(false);

  /** AVATAR MENU (logout) */
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const handleLogoutClick = (e: React.MouseEvent<HTMLElement>) =>
    setAnchorEl(e.currentTarget);
  const handleCloseLogout = () => setAnchorEl(null);

  const handleLogoutRequest = async () => {
    try {
      const member = new MemberService();
      await member.logout();
      await sweetTopSmallSuccessAlert("See you soon!", 900);
    } catch (err) {
      // Token allaqachon eskirgan bo'lishi mumkin — baribir frontend'dan chiqaramiz
      console.log(err);
    } finally {
      setAuthMember(null);
    }
  };

  /** 1. Sahifa ochilganda: localStorage'dagi a'zo hali ham haqiqiymi? (GET /member/detail) */
  useEffect(() => {
    if (!authMember) return;
    const member = new MemberService();
    member
      .getMemberDetail()
      .then((data) => setAuthMember(data))
      .catch((err) => {
        // 401 — cookie'dagi token eskirgan: foydalanuvchini chiqaramiz
        if (err?.response?.status === 401) setAuthMember(null);
      });
    // faqat birinchi yuklanishda
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** 2. Login holati o'zgarganda — sevimlilar ID'larini yuklaymiz (GET /wishlist/all) */
  const authMemberId = authMember?._id;
  useEffect(() => {
    if (!authMemberId) {
      setWishlistIds([]);
      return;
    }
    const wishlist = new WishlistService();
    wishlist
      .getMyWishlist()
      .then((items) =>
        setWishlistIds(
          items
            .filter((item) => item.productId)
            .map((item) => item.productId!._id),
        ),
      )
      .catch((err) => sweetErrorHandling(err));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authMemberId]);

  /** 3. Sahifa almashganda tepaga qaytish */
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [location.pathname]);

  const navbarProps: NavbarProps = {
    cartItems,
    onAdd,
    onRemove,
    onDelete,
    onDeleteAll,
    setSignupOpen,
    setLoginOpen,
    anchorEl,
    handleLogoutClick,
    handleCloseLogout,
    handleLogoutRequest,
  };

  return (
    <>
      {location.pathname === "/" ? (
        <HomeNavbar {...navbarProps} />
      ) : (
        <OtherNavbar {...navbarProps} />
      )}

      <Routes>
        <Route path="/" element={<HomePage onAdd={onAdd} />} />
        <Route path="/products/*" element={<ProductsPage onAdd={onAdd} />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/member-page" element={<UserPage />} />
        <Route path="/wishlist" element={<WishlistPage onAdd={onAdd} />} />
        <Route path="/compare" element={<ComparePage onAdd={onAdd} />} />
        <Route path="/help" element={<HelpPage />} />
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
