import { createTheme } from "@mui/material/styles";

export type Mode = "day" | "night";

const colors = {
  day: {
    white: "#ffffff",
    paper: "#ffffff",
    ink: "#141414",
    muted: "#6b6875",
    line: "#ececf0",
    accent: "#ff0a78",
  },
  night: {
    white: "#17121f",
    paper: "#1f1929",
    ink: "#f4f1fa",
    muted: "#a49db4",
    line: "#342d42",
    accent: "#e0006a",
  },
};

const getTheme = (mode: Mode) => {
  const color = colors[mode];

  return createTheme({
    palette: {
      mode: mode === "night" ? "dark" : "light",
      background: {
        default: color.white,
        paper: color.paper,
      },
      primary: {
        main: color.ink,
        contrastText: color.white,
      },
      secondary: {
        main: color.accent,
        contrastText: "#ffffff",
      },
      text: {
        primary: color.ink,
        secondary: color.muted,
      },
      divider: color.line,
    },
    shape: {
      borderRadius: 12,
    },
    typography: {
      fontFamily: '"Archivo", -apple-system, "Segoe UI", Roboto, sans-serif',
      button: {
        textTransform: "none",
        fontWeight: 600,
      },
    },
    components: {
      MuiButton: {
        defaultProps: { disableElevation: true },
      },
      MuiContainer: {
        styleOverrides: {
          maxWidthLg: {
            "@media (min-width: 1200px)": { maxWidth: "1300px" },
          },
        },
      },
      MuiPaper: {
        styleOverrides: { root: { backgroundImage: "none" } },
      },
    },
  });
};

export default getTheme;
