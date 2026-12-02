import React from "react";
import {
  Badge,
  Box,
  Button,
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
import { NavLink, useNavigate } from "react-router-dom";
import Basket from "./Basket";
import Notifications from "./Notifications";
import Logo from "../logo";
import { CartItem } from "../../../lib/types/search";
import { imageUrl } from "../../../lib/config";
import { useGlobals } from "../../hooks/useGlobals";

/** HomeNavbar va OtherNavbar bir xil props oladi (App.tsx'dan) */
export interface NavbarProps {
  cartItems: CartItem[];
  onAdd: (item: CartItem) => void;
  onRemove: (item: CartItem) => void;
  onDelete: (item: CartItem) => void;
  onDeleteAll: () => void;
  setSignupOpen: (isOpen: boolean) => void;
  setLoginOpen: (isOpen: boolean) => void;
  handleLogoutClick: (e: React.MouseEvent<HTMLElement>) => void;
  anchorEl: HTMLElement | null;
  handleCloseLogout: () => void;
  handleLogoutRequest: () => void;
}

const navClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? "nav-pill active" : "nav-pill";

/**
 * Burak'da HomeNavbar va OtherNavbar ichida menyu ikki marta yozilgan edi.
 * Bu yerda menyu bitta komponent — ikkala navbar ham shuni ishlatadi.
 */
export default function NavMenu(props: NavbarProps) {
  const {
    cartItems,
    onAdd,
    onRemove,
    onDelete,
    onDeleteAll,
    setLoginOpen,
    handleLogoutClick,
    anchorEl,
    handleCloseLogout,
    handleLogoutRequest,
  } = props;
  const { authMember, compareItems } = useGlobals();
  const navigate = useNavigate();

  return (
    <Stack className="menu">
      <Logo />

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
          <Box
            component="img"
            className="user-avatar"
            alt={authMember.memberNick}
            src={imageUrl(authMember.memberImage, "/icons/default-user.svg")}
            aria-haspopup="true"
            onClick={handleLogoutClick}
          />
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
  );
}
