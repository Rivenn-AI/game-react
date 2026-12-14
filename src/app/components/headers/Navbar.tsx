import { useEffect, useState } from "react";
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
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import Logout from "@mui/icons-material/Logout";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import BalanceIcon from "@mui/icons-material/Balance";
import AdminPanelSettingsOutlinedIcon from "@mui/icons-material/AdminPanelSettingsOutlined";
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
  setLoginOpen: (isOpen: boolean) => void;
  onLogout: () => void;
}

const navClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? "nav-pill active" : "nav-pill";

export default function Navbar(props: NavbarProps) {
  const {
    cartItems,
    onAdd,
    onRemove,
    onDelete,
    onDeleteAll,
    compareItems,
    setLoginOpen,
    onLogout,
  } = props;
  const { authMember, mode, toggleMode } = useGlobals();
  const navigate = useNavigate();
  const isHome = useLocation().pathname === "/";
  const isAdmin = authMember?.memberType === MemberType.ADMIN;
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const [overHero, setOverHero] = useState<boolean>(isHome);

  useEffect(() => {
    const update = () => {
      const hero = document.querySelector(".hero");
      setOverHero(Boolean(hero && hero.getBoundingClientRect().bottom > 80));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [isHome]);

  return (
    <div className={overHero ? "navbar over-hero" : "navbar"}>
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
            <NavLink to="/build" className={navClass}>
              Build PC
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
            <IconButton
              className="icon-circle"
              aria-label={mode === "day" ? "night mode" : "day mode"}
              onClick={toggleMode}
            >
              {mode === "day" ? (
                <DarkModeOutlinedIcon />
              ) : (
                <LightModeOutlinedIcon />
              )}
            </IconButton>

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
                className="icon-circle wishlist-icon"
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
      </Container>
    </div>
  );
}
