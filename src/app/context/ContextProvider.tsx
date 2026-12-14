import { ReactNode, useMemo, useState } from "react";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import getTheme, { Mode } from "../MaterialTheme";
import { Member } from "../../lib/types/member";
import { GlobalContext } from "../hooks/useGlobals";

const getSavedMember = (): Member | null => {
  try {
    const saved = localStorage.getItem("memberData");
    return saved ? JSON.parse(saved) : null;
  } catch {
    localStorage.removeItem("memberData");
    return null;
  }
};

const getSavedMode = (): Mode =>
  document.documentElement.dataset.mode === "night" ? "night" : "day";

const ContextProvider = ({ children }: { children: ReactNode }) => {
  const [authMember, setAuthMemberState] = useState<Member | null>(
    getSavedMember,
  );
  const [orderBuilder, setOrderBuilder] = useState<Date>(new Date());
  const [mode, setMode] = useState<Mode>(getSavedMode);
  const theme = useMemo(() => getTheme(mode), [mode]);

  const toggleMode = () => {
    const newMode = mode === "day" ? "night" : "day";
    document.documentElement.dataset.mode = newMode;
    localStorage.setItem("modeData", newMode);
    setMode(newMode);
  };

  const setAuthMember = (member: Member | null) => {
    setAuthMemberState(member);
    if (member) localStorage.setItem("memberData", JSON.stringify(member));
    else {
      localStorage.removeItem("memberData");
      localStorage.removeItem("buildData");
    }
  };

  return (
    <GlobalContext.Provider
      value={{
        authMember,
        setAuthMember,
        orderBuilder,
        setOrderBuilder,
        mode,
        toggleMode,
      }}
    >
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </GlobalContext.Provider>
  );
};

export default ContextProvider;
