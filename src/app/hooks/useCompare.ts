import { useState } from "react";
import { Product } from "../../lib/types/product";
import { Messages } from "../../lib/config";
import { sweetErrorHandling } from "../../lib/sweetAlert";

/** Taqqoslash ro'yxati — useBasket bilan bir xil usul, localStorage "compareData" */
const useCompare = () => {
  const compareJson: string | null = localStorage.getItem("compareData");
  const currentCompare = compareJson ? JSON.parse(compareJson) : [];
  const [compareItems, setCompareItems] = useState<Product[]>(currentCompare);

  const onCompareToggle = (input: Product) => {
    // Ro'yxatda bormi?
    const exist = compareItems.find((item: Product) => item._id === input._id);

    if (exist) {
      // bor bo'lsa -> olib tashlaymiz
      const compareUpdate = compareItems.filter(
        (item: Product) => item._id !== input._id,
      );
      setCompareItems(compareUpdate);
      localStorage.setItem("compareData", JSON.stringify(compareUpdate));
    } else {
      // yo'q bo'lsa -> qo'shamiz (ko'pi bilan 4 ta)
      if (compareItems.length >= 4) {
        sweetErrorHandling(new Error(Messages.error6)).then();
        return;
      }
      const compareUpdate = [...compareItems, { ...input }];
      setCompareItems(compareUpdate);
      localStorage.setItem("compareData", JSON.stringify(compareUpdate));
    }
  };

  const onCompareDeleteAll = () => {
    setCompareItems([]);
    localStorage.removeItem("compareData");
  };

  return {
    compareItems,
    onCompareToggle,
    onCompareDeleteAll,
  };
};

export default useCompare;
