import { useState } from "react";
import { CartItem } from "../../lib/types/cart";

// The cart is kept in localStorage, so it stays after a page reload
const useBasket = () => {
  const cartJson = localStorage.getItem("cartData");
  const [cartItems, setCartItems] = useState<CartItem[]>(
    cartJson ? JSON.parse(cartJson) : [],
  );

  const saveCart = (items: CartItem[]) => {
    setCartItems(items);
    localStorage.setItem("cartData", JSON.stringify(items));
  };

  const onAdd = (input: CartItem) => {
    const exist = cartItems.find((item) => item._id === input._id);
    if (exist) {
      saveCart(
        cartItems.map((item) =>
          item._id === input._id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
    } else {
      saveCart([...cartItems, { ...input }]);
    }
  };

  const onRemove = (input: CartItem) => {
    const exist = cartItems.find((item) => item._id === input._id);
    if (!exist) return;

    if (exist.quantity === 1) {
      saveCart(cartItems.filter((item) => item._id !== input._id));
    } else {
      saveCart(
        cartItems.map((item) =>
          item._id === input._id
            ? { ...item, quantity: item.quantity - 1 }
            : item,
        ),
      );
    }
  };

  const onDelete = (input: CartItem) => {
    saveCart(cartItems.filter((item) => item._id !== input._id));
  };

  const onDeleteAll = () => {
    setCartItems([]);
    localStorage.removeItem("cartData");
  };

  return { cartItems, onAdd, onRemove, onDelete, onDeleteAll };
};

export default useBasket;
