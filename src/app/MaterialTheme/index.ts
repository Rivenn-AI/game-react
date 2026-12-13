import { createTheme } from "@mui/material/styles";

// primary = black (text and buttons), secondary = pink (prices, "Add to cart", active states)
const theme = createTheme({
  palette: {
    mode: "light",
    background: {
      default: "#ffffff",
      paper: "#ffffff",
    },
    primary: {
      main: "#141414",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#ff0a78",
      contrastText: "#ffffff",
    },
    text: {
      primary: "#141414",
      secondary: "#6b6875",
    },
    divider: "#ececf0",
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
    MuiCssBaseline: {
      styleOverrides: {
        body: { background: "#ffffff" },
      },
    },
  },
});

export default theme;
