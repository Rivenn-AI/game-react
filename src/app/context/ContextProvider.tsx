import { ReactNode, useState } from "react";
import { Member } from "../../lib/types/member";
import { GlobalContext } from "../hooks/useGlobals";

// Reads the saved member from localStorage when the app starts
const getSavedMember = (): Member | null => {
  try {
    const saved = localStorage.getItem("memberData");
    return saved ? JSON.parse(saved) : null;
  } catch {
    localStorage.removeItem("memberData");
    return null;
  }
};

const ContextProvider = ({ children }: { children: ReactNode }) => {
  const [authMember, setAuthMemberState] = useState<Member | null>(
    getSavedMember,
  );
  // Changing this date tells the order lists and notifications to reload
  const [orderBuilder, setOrderBuilder] = useState<Date>(new Date());

  // Keeps the logged in member in state and in localStorage
  const setAuthMember = (member: Member | null) => {
    setAuthMemberState(member);
    if (member) localStorage.setItem("memberData", JSON.stringify(member));
    else localStorage.removeItem("memberData");
  };

  return (
    <GlobalContext.Provider
      value={{ authMember, setAuthMember, orderBuilder, setOrderBuilder }}
    >
      {children}
    </GlobalContext.Provider>
  );
};

export default ContextProvider;
