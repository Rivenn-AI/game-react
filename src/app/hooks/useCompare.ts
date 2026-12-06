import { useState } from "react";
import { Product } from "../../lib/types/product";
import { Messages } from "../../lib/config";
import { sweetErrorHandling } from "../../lib/sweetAlert";

// Compare list, kept in localStorage like the cart (up to 4 products)
const useCompare = () => {
  const compareJson = localStorage.getItem("compareData");
  const [compareItems, setCompareItems] = useState<Product[]>(
    compareJson ? JSON.parse(compareJson) : [],
  );

  const saveCompare = (items: Product[]) => {
    setCompareItems(items);
    localStorage.setItem("compareData", JSON.stringify(items));
  };

  const onCompareToggle = (input: Product) => {
    const exist = compareItems.some((item) => item._id === input._id);
    if (exist) {
      saveCompare(compareItems.filter((item) => item._id !== input._id));
    } else if (compareItems.length >= 4) {
      sweetErrorHandling(new Error(Messages.error6));
    } else {
      saveCompare([...compareItems, { ...input }]);
    }
  };

  const onCompareDeleteAll = () => {
    setCompareItems([]);
    localStorage.removeItem("compareData");
  };

  return { compareItems, onCompareToggle, onCompareDeleteAll };
};

export default useCompare;
