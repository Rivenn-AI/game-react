import { useState } from "react";
import { CartItem } from "../../lib/types/search";

/** Savat — Burak'dagi useBasket bilan bir xil mantiq, localStorage "cartData" da saqlanadi */
const useBasket = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const cartJson = localStorage.getItem("cartData");
      return cartJson ? JSON.parse(cartJson) : [];
    } catch {
      localStorage.removeItem("cartData");
      return [];
    }
  });

  const save = (items: CartItem[]) => {
    setCartItems(items);
    localStorage.setItem("cartData", JSON.stringify(items));
  };

  /** Mahsulot qo'shish: bor bo'lsa sonini +1, yo'q bo'lsa yangi qator */
  const onAdd = (input: CartItem) => {
    const exist = cartItems.find((item) => item._id === input._id);
    if (exist) {
      save(
        cartItems.map((item) =>
          item._id === input._id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
    } else {
      save([...cartItems, { ...input }]);
    }
  };

  /** Sonini -1, 1 ta qolgan bo'lsa savatdan olib tashlaydi */
  const onRemove = (input: CartItem) => {
    const exist = cartItems.find((item) => item._id === input._id);
    if (!exist) return;
    if (exist.quantity === 1) {
      save(cartItems.filter((item) => item._id !== input._id));
    } else {
      save(
        cartItems.map((item) =>
          item._id === input._id
            ? { ...item, quantity: item.quantity - 1 }
            : item,
        ),
      );
    }
  };

  const onDelete = (input: CartItem) => {
    save(cartItems.filter((item) => item._id !== input._id));
  };

  const onDeleteAll = () => {
    setCartItems([]);
    localStorage.removeItem("cartData");
  };

  return { cartItems, onAdd, onRemove, onDelete, onDeleteAll };
};

export default useBasket;
