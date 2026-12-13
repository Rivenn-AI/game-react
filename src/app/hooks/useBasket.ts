import { useState } from "react";
import { CartItem } from "../../lib/types/cart";
import { Messages } from "../../lib/config";
import { sweetErrorHandling } from "../../lib/sweetAlert";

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

  // Returns false when the cart already has every piece in stock
  const onAdd = (input: CartItem): boolean => {
    const exist = cartItems.find((item) => item._id === input._id);
    const quantity = exist ? exist.quantity : 0;
    if (input.stock !== undefined && quantity >= input.stock) {
      sweetErrorHandling(new Error(Messages.error7));
      return false;
    }

    if (exist) {
      saveCart(
        cartItems.map((item) =>
          item._id === input._id
            ? { ...item, quantity: item.quantity + 1, stock: input.stock }
            : item,
        ),
      );
    } else {
      saveCart([...cartItems, { ...input }]);
    }
    return true;
  };

  // Adds one piece of every item at once (the "Build your own PC" page).
  // Returns the names that could not be added because the stock is over
  const onAddMany = (items: CartItem[]): string[] => {
    const cart = [...cartItems];
    const skipped: string[] = [];

    items.forEach((item) => {
      const index = cart.findIndex((inCart) => inCart._id === item._id);
      const quantity = index === -1 ? 0 : cart[index].quantity;
      if (item.stock !== undefined && quantity >= item.stock) {
        skipped.push(item.name);
      } else if (index === -1) {
        cart.push({ ...item });
      } else {
        cart[index] = { ...item, quantity: quantity + 1 };
      }
    });

    saveCart(cart);
    return skipped;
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

  return { cartItems, onAdd, onAddMany, onRemove, onDelete, onDeleteAll };
};

export default useBasket;
