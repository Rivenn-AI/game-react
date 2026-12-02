import { createContext, useContext } from "react";
import { Member } from "../../lib/types/member";
import { Product } from "../../lib/types/product";

interface GlobalInterface {
  /** Login bo'lgan a'zo (localStorage "memberData" bilan sinxron) */
  authMember: Member | null;
  setAuthMember: (member: Member | null) => void;

  /** Buyurtmalarni qayta yuklash signali (Burak'dagi kabi) */
  orderBuilder: Date;
  setOrderBuilder: (input: Date) => void;

  /** Sevimlilar ro'yxatidagi mahsulot ID'lari — kartadagi yurakchani bo'yash uchun */
  wishlistIds: string[];
  setWishlistIds: (ids: string[]) => void;

  /** Taqqoslash ro'yxati (localStorage "compareData") */
  compareItems: Product[];
  onCompareToggle: (product: Product) => void;
  onCompareClear: () => void;
}

export const GlobalContext = createContext<GlobalInterface | undefined>(
  undefined,
);

export const useGlobals = () => {
  const context = useContext(GlobalContext);
  if (context === undefined) throw new Error("useGlobals within Provider");
  return context;
};
