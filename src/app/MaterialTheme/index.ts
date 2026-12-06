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
      secondary: "#8a8a93",
    },
    divider: "#ececf0",
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily: '"Poppins", -apple-system, "Segoe UI", Roboto, sans-serif',
    button: {
      textTransform: "none",
      fontWeight: 500,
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
