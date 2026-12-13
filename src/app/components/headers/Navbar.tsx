import { useState } from "react";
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
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import Basket from "./Basket";
import Notifications from "./Notifications";
import { CartItem } from "../../../lib/types/cart";
import { Product } from "../../../lib/types/product";
import { memberImageUrl } from "../../../lib/config";
import { MemberType } from "../../../lib/enums/member.enum";
import { useGlobals } from "../../hooks/useGlobals";

interface NavbarProps {
  cartItems: CartItem[];
  onAdd: (item: CartItem) => boolean;
  onRemove: (item: CartItem) => void;
  onDelete: (item: CartItem) => void;
  onDeleteAll: () => void;
  compareItems: Product[];
  setSignupOpen: (isOpen: boolean) => void;
  setLoginOpen: (isOpen: boolean) => void;
  onLogout: () => void;
}

const navClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? "nav-pill active" : "nav-pill";

// On the home page the navbar is a full screen hero (background image is in CSS),
// on other pages it is a small bar
export default function Navbar(props: NavbarProps) {
  const {
    cartItems,
    onAdd,
    onRemove,
    onDelete,
    onDeleteAll,
    compareItems,
    setSignupOpen,
    setLoginOpen,
    onLogout,
  } = props;
  const { authMember } = useGlobals();
  const navigate = useNavigate();
  const isHome = useLocation().pathname === "/";
  const isAdmin = authMember?.memberType === MemberType.ADMIN;
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  // The arrow at the bottom of the hero scrolls to the next section
  const scrollToContent = () => {
    const hero = document.querySelector(".home-navbar");
    if (hero) {
      window.scrollTo({
        top: hero.getBoundingClientRect().height,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className={isHome ? "home-navbar" : "other-navbar"}>
      <Container className="navbar-container">
        <Stack className="menu">
          <NavLink to="/" className="brand-logo">
            GAME<span>STORE</span>
          </NavLink>

          <Stack className="links">
            <NavLink to="/" end className={navClass}>
              Home
            </NavLink>
            <NavLink to="/products" className={navClass}>
              Shop
            </NavLink>
            {authMember && (
              <NavLink to="/orders" className={navClass}>
                Orders
              </NavLink>
            )}
            {authMember && (
              <NavLink to="/member-page" className={navClass}>
                My Page
              </NavLink>
            )}
            <NavLink to="/help" className={navClass}>
              Help
            </NavLink>
          </Stack>

          <Stack className="icons">
            {compareItems.length > 0 && (
              <IconButton
                className="icon-circle"
                aria-label="compare"
                onClick={() => navigate("/compare")}
              >
                <Badge badgeContent={compareItems.length} color="secondary">
                  <BalanceIcon />
                </Badge>
              </IconButton>
            )}

            {authMember && (
              <IconButton
                className="icon-circle"
                aria-label="wishlist"
                onClick={() => navigate("/wishlist")}
              >
                <FavoriteBorderIcon />
              </IconButton>
            )}

            {authMember && <Notifications />}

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
                {isAdmin && (
                  <NavLink to="/admin" className="admin-badge">
                    <AdminPanelSettingsOutlinedIcon /> Admin
                  </NavLink>
                )}
                <Box
                  component="img"
                  className={isAdmin ? "user-avatar admin" : "user-avatar"}
                  alt={authMember.memberNick}
                  src={memberImageUrl(authMember)}
                  aria-haspopup="true"
                  onClick={(e) => setAnchorEl(e.currentTarget)}
                />
              </Stack>
            )}

            {/* Account menu. It closes by itself when the member logs out */}
            <Menu
              anchorEl={anchorEl}
              id="account-menu"
              open={Boolean(anchorEl) && Boolean(authMember)}
              onClose={() => setAnchorEl(null)}
              onClick={() => setAnchorEl(null)}
              transformOrigin={{ horizontal: "right", vertical: "top" }}
              anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
              slotProps={{ paper: { className: "dropdown-paper" } }}
            >
              {isAdmin && (
                <MenuItem onClick={() => navigate("/admin")}>
                  <ListItemIcon>
                    <AdminPanelSettingsOutlinedIcon fontSize="small" />
                  </ListItemIcon>
                  Admin panel
                </MenuItem>
              )}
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
              <MenuItem onClick={onLogout} className="logout-item">
                <ListItemIcon>
                  <Logout fontSize="small" color="secondary" />
                </ListItemIcon>
                Logout
              </MenuItem>
            </Menu>
          </Stack>
        </Stack>

        {isHome && (
          <>
            <Stack className="header-frame">
              <Stack className="detail">
                <Box className="hero-eyebrow">Gaming PCs · Laptops · Gear</Box>
                <Box className="head-main-text">
                  Level up
                  <br />
                  your setup<span></span>
                </Box>
                <Box className="hero-sub">
                  Hand-picked hardware for players who take their games
                  seriously. Free delivery from $100.
                </Box>
                <Stack className="signup" direction="row" gap={1.5}>
                  {!authMember && (
                    <Button
                      variant="contained"
                      className="signup-button"
                      onClick={() => setSignupOpen(true)}
                    >
                      Sign up
                    </Button>
                  )}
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
          </>
        )}
      </Container>
    </div>
  );
}
