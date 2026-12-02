import { ReactNode, useState } from "react";
import { Member } from "../../lib/types/member";
import { Product } from "../../lib/types/product";
import { GlobalContext } from "../hooks/useGlobals";
import { sweetErrorHandling } from "../../lib/sweetAlert";

const MAX_COMPARE = 4;

/** localStorage'dan xavfsiz o'qish: buzilgan JSON bo'lsa tozalab, default qaytaradi */
function readStorage<V>(key: string, fallback: V): V {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as V) : fallback;
  } catch {
    localStorage.removeItem(key);
    return fallback;
  }
}

const ContextProvider = ({ children }: { children: ReactNode }) => {
  /** AUTH MEMBER */
  const [authMember, setAuthMemberState] = useState<Member | null>(() =>
    readStorage<Member | null>("memberData", null),
  );

  const setAuthMember = (member: Member | null) => {
    setAuthMemberState(member ? { ...member } : null);
    if (member) localStorage.setItem("memberData", JSON.stringify(member));
    else localStorage.removeItem("memberData");
  };

  /** ORDER BUILDER */
  const [orderBuilder, setOrderBuilder] = useState<Date>(new Date());

  /** WISHLIST IDS */
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);

  /** COMPARE */
  const [compareItems, setCompareItems] = useState<Product[]>(() =>
    readStorage<Product[]>("compareData", []),
  );

  const saveCompare = (items: Product[]) => {
    setCompareItems(items);
    localStorage.setItem("compareData", JSON.stringify(items));
  };

  const onCompareToggle = (product: Product) => {
    const exist = compareItems.some((item) => item._id === product._id);
    if (exist) {
      saveCompare(compareItems.filter((item) => item._id !== product._id));
      return;
    }
    if (compareItems.length >= MAX_COMPARE) {
      sweetErrorHandling(`You can compare up to ${MAX_COMPARE} products.`);
      return;
    }
    saveCompare([...compareItems, product]);
  };

  const onCompareClear = () => {
    setCompareItems([]);
    localStorage.removeItem("compareData");
  };

  return (
    <GlobalContext.Provider
      value={{
        authMember,
        setAuthMember,
        orderBuilder,
        setOrderBuilder,
        wishlistIds,
        setWishlistIds,
        compareItems,
        onCompareToggle,
        onCompareClear,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};

export default ContextProvider;
