import React from "react";
import {
  Badge,
  Box,
  Button,
  Container,
  IconButton,
  ListItemIcon,
  Menu,
  MenuItem,
  Stack,
} from "@mui/material";
import Logout from "@mui/icons-material/Logout";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import BalanceIcon from "@mui/icons-material/Balance";
import AdminPanelSettingsOutlinedIcon from "@mui/icons-material/AdminPanelSettingsOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { NavLink, useNavigate } from "react-router-dom";
import Basket from "./Basket";
import Notifications from "./Notifications";
import { CartItem } from "../../../lib/types/search";
import { Product } from "../../../lib/types/product";
import { serverApi } from "../../../lib/config";
import { MemberType } from "../../../lib/enums/member.enum";
import { useGlobals } from "../../hooks/useGlobals";

interface HomeNavbarProps {
  cartItems: CartItem[];
  onAdd: (item: CartItem) => void;
  onRemove: (item: CartItem) => void;
  onDelete: (item: CartItem) => void;
  onDeleteAll: () => void;
  compareItems: Product[];
  setSignupOpen: (isOpen: boolean) => void;
  setLoginOpen: (isOpen: boolean) => void;
  handleLogoutClick: (e: React.MouseEvent<HTMLElement>) => void;
  anchorEl: HTMLElement | null;
  handleCloseLogout: () => void;
  handleLogoutRequest: () => void;
}

/**
 * Bosh sahifa navbari — butun ekranni egallaydigan hero.
 * Fon rasmi CSS'da: .home-navbar { background: url("/img/hero.jpg") }
 */
export default function HomeNavbar(props: HomeNavbarProps) {
  const {
    cartItems,
    onAdd,
    onRemove,
    onDelete,
    onDeleteAll,
    compareItems,
    setSignupOpen,
    setLoginOpen,
    handleLogoutClick,
    anchorEl,
    handleCloseLogout,
    handleLogoutRequest,
  } = props;
  const { authMember } = useGlobals();
  const isAdmin = authMember?.memberType === MemberType.ADMIN;
  const navigate = useNavigate();

  /** HANDLERS */
  // Pastdagi strelka — keyingi bo'limga silliq tushiradi
  const scrollToContent = () => {
    const hero = document.querySelector(".home-navbar");
    if (hero)
      window.scrollTo({
        top: hero.getBoundingClientRect().height,
        behavior: "smooth",
      });
  };

  return (
    <div className="home-navbar">
      <Container className="navbar-container">
        <Stack className="menu">
          <NavLink to="/" className="brand-logo">
            GAME<span>STORE</span>
          </NavLink>

          <Stack className="links">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                isActive ? "nav-pill active" : "nav-pill"
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/products"
              className={({ isActive }) =>
                isActive ? "nav-pill active" : "nav-pill"
              }
            >
              Shop
            </NavLink>
            {authMember ? (
              <NavLink
                to="/orders"
                className={({ isActive }) =>
                  isActive ? "nav-pill active" : "nav-pill"
                }
              >
                Orders
              </NavLink>
            ) : null}
            {authMember ? (
              <NavLink
                to="/member-page"
                className={({ isActive }) =>
                  isActive ? "nav-pill active" : "nav-pill"
                }
              >
                My Page
              </NavLink>
            ) : null}
            <NavLink
              to="/help"
              className={({ isActive }) =>
                isActive ? "nav-pill active" : "nav-pill"
              }
            >
              Help
            </NavLink>
          </Stack>

          <Stack className="icons">
            {/* COMPARE */}
            {compareItems.length > 0 ? (
              <IconButton
                className="icon-circle"
                aria-label="compare"
                onClick={() => navigate("/compare")}
              >
                <Badge badgeContent={compareItems.length} color="secondary">
                  <BalanceIcon />
                </Badge>
              </IconButton>
            ) : null}

            {/* WISHLIST */}
            {authMember ? (
              <IconButton
                className="icon-circle"
                aria-label="wishlist"
                onClick={() => navigate("/wishlist")}
              >
                <FavoriteBorderIcon />
              </IconButton>
            ) : null}

            {/* NOTIFICATIONS */}
            {authMember ? <Notifications /> : null}

            {/* BASKET */}
            <Basket
              cartItems={cartItems}
              onAdd={onAdd}
              onRemove={onRemove}
              onDelete={onDelete}
              onDeleteAll={onDeleteAll}
              setLoginOpen={setLoginOpen}
            />

            {!authMember ? (
              <Button
                variant="contained"
                className="login-button"
                onClick={() => setLoginOpen(true)}
              >
                Login
              </Button>
            ) : (
              <Stack direction="row" alignItems="center" gap={1}>
                {/* ADMIN bo'lsa — avatar yonida belgi */}
                {isAdmin ? (
                  <span className="admin-badge">
                    <AdminPanelSettingsOutlinedIcon /> Admin
                  </span>
                ) : null}
                <Box
                  component="img"
                  className={isAdmin ? "user-avatar admin" : "user-avatar"}
                  alt={authMember.memberNick}
                  src={
                    authMember.memberImage
                      ? `${serverApi}/${authMember.memberImage}`
                      : "/icons/default-user.svg"
                  }
                  aria-haspopup="true"
                  onClick={handleLogoutClick}
                />
              </Stack>
            )}

            <Menu
              anchorEl={anchorEl}
              id="account-menu"
              open={Boolean(anchorEl)}
              onClose={handleCloseLogout}
              onClick={handleCloseLogout}
              transformOrigin={{ horizontal: "right", vertical: "top" }}
              anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
              slotProps={{ paper: { className: "dropdown-paper" } }}
            >
              <MenuItem onClick={() => navigate("/member-page")}>
                <ListItemIcon>
                  <PersonOutlineIcon fontSize="small" />
                </ListItemIcon>
                My Page
              </MenuItem>
              <MenuItem onClick={() => navigate("/orders")}>
                <ListItemIcon>
                  <ReceiptLongOutlinedIcon fontSize="small" />
                </ListItemIcon>
                Orders
              </MenuItem>
              <MenuItem onClick={() => navigate("/wishlist")}>
                <ListItemIcon>
                  <FavoriteBorderIcon fontSize="small" />
                </ListItemIcon>
                Wishlist
              </MenuItem>
              <MenuItem onClick={handleLogoutRequest} className="logout-item">
                <ListItemIcon>
                  <Logout fontSize="small" color="secondary" />
                </ListItemIcon>
                Logout
              </MenuItem>
            </Menu>
          </Stack>
        </Stack>

        <Stack className="header-frame">
          <Stack className="detail">
            <Box className="hero-eyebrow">Gaming PCs · Laptops · Gear</Box>
            <Box className="head-main-text">
              Level up
              <br />
              your setup<span></span>
            </Box>
            <Box className="hero-sub">
              Hand-picked hardware for players who take their games seriously.
              Free delivery from $100.
            </Box>
            <Stack className="signup" direction="row" gap={1.5}>
              {!authMember ? (
                <Button
                  variant="contained"
                  className="signup-button"
                  onClick={() => setSignupOpen(true)}
                >
                  Sign up
                </Button>
              ) : null}
              <Button
                variant="outlined"
                className="shop-button"
                endIcon={<ArrowForwardIcon />}
                onClick={() => navigate("/products")}
              >
                Shop now
              </Button>
            </Stack>
          </Stack>
        </Stack>

        <Box
          component="button"
          className="scroll-hint"
          onClick={scrollToContent}
          sx={{ border: 0, background: "none", fontFamily: "inherit" }}
        >
          Scroll
          <KeyboardArrowDownIcon />
        </Box>
      </Container>
    </div>
  );
}
