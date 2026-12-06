import React from "react";
import { Box, Button, Stack } from "@mui/material";
import IconButton from "@mui/material/IconButton";
import Badge from "@mui/material/Badge";
import Menu from "@mui/material/Menu";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import CloseIcon from "@mui/icons-material/Close";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import { useNavigate } from "react-router-dom";
import { CartItem } from "../../../lib/types/search";
import { serverApi } from "../../../lib/config";
import { sweetErrorHandling } from "../../../lib/sweetAlert";
import { useGlobals } from "../../hooks/useGlobals";
import OrderService from "../../services/OrderService";

interface BasketProps {
  cartItems: CartItem[];
  onAdd: (input: CartItem) => void;
  onRemove: (input: CartItem) => void;
  onDelete: (input: CartItem) => void;
  onDeleteAll: () => void;
  setLoginOpen: (isOpen: boolean) => void;
}

export default function Basket(props: BasketProps) {
  const { cartItems, onAdd, onRemove, onDelete, onDeleteAll, setLoginOpen } =
    props;
  const { authMember, setOrderBuilder } = useGlobals();
  const navigate = useNavigate();

  const itemsPrice = cartItems.reduce(
    (a: number, c: CartItem) => a + c.quantity * c.price,
    0,
  ); // Savatdagi mahsulotlar narxi
  const shippingCost: number = itemsPrice < 100 ? 5 : 0; // backend'dagi qoida bilan bir xil
  const totalPrice = itemsPrice + shippingCost;
  const itemsCount = cartItems.reduce(
    (a: number, c: CartItem) => a + c.quantity,
    0,
  );

  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  /** HANDLERS **/
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(e.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const proceedOrderHandler = async () => {
    try {
      handleClose();
      if (!authMember) {
        setLoginOpen(true); // login bo'lmagan bo'lsa — login oynasi ochiladi
        return;
      }
      const order = new OrderService();
      await order.createOrder(cartItems);
      onDeleteAll();
      setOrderBuilder(new Date());
      navigate("/orders");
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  return (
    <Box>
      <IconButton
        className="icon-circle"
        aria-label="cart"
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        onClick={handleClick}
      >
        <Badge badgeContent={itemsCount} color="secondary">
          <ShoppingCartOutlinedIcon />
        </Badge>
      </IconButton>
      <Menu
        anchorEl={anchorEl}
        id="basket-menu"
        open={open}
        onClose={handleClose}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        slotProps={{ paper: { className: "dropdown-paper" } }}
      >
        <Stack className="basket-frame">
          <Box className="all-check-box">
            {cartItems.length === 0 ? (
              <span>Your cart is empty</span>
            ) : (
              <>
                <span>Cart · {itemsCount} items</span>
                <Button
                  size="small"
                  color="inherit"
                  startIcon={<DeleteOutlineIcon />}
                  onClick={() => onDeleteAll()}
                >
                  Clear
                </Button>
              </>
            )}
          </Box>

          <Box className="orders-wrapper">
            {cartItems.map((item: CartItem) => {
              const imagePath = `${serverApi}/${item.image}`;
              return (
                <Box className="basket-info-box" key={item._id}>
                  <img src={imagePath} className="product-img" alt={item.name} />
                  <Box className="product-info">
                    <span className="product-name">{item.name}</span>
                    <span className="product-price">
                      ${item.price.toLocaleString("en-US")} × {item.quantity}
                    </span>
                  </Box>
                  <Box className="qty-box">
                    <button onClick={() => onRemove(item)} aria-label="decrease">
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button onClick={() => onAdd(item)} aria-label="increase">
                      +
                    </button>
                  </Box>
                  <IconButton
                    size="small"
                    className="cancel-btn"
                    aria-label="remove"
                    onClick={() => onDelete(item)}
                  >
                    <CloseIcon fontSize="small" />
                  </IconButton>
                </Box>
              );
            })}
          </Box>

          {cartItems.length !== 0 ? (
            <Box className="basket-order">
              <Box className="price">
                <span>
                  Items ${itemsPrice.toLocaleString("en-US")} + delivery $
                  {shippingCost}
                </span>
                <strong>Total ${totalPrice.toLocaleString("en-US")}</strong>
              </Box>
              <Button
                startIcon={<ShoppingCartOutlinedIcon />}
                variant="contained"
                color="secondary"
                onClick={proceedOrderHandler}
              >
                Order
              </Button>
            </Box>
          ) : null}
        </Stack>
      </Menu>
    </Box>
  );
}
