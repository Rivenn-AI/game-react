import React from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import App from "./app/App";
import { store } from "./app/store";
import theme from "./app/MaterialTheme";
import ContextProvider from "./app/context/ContextProvider";
import "./css/index.css";

/**
 * Kirish nuqtasi (Burak'dagi index.tsx bilan bir xil tartib):
 * Redux Provider -> Context -> MUI Theme -> Router -> App
 */
const container = document.getElementById("root")!;
const root = createRoot(container);
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <ContextProvider>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </ThemeProvider>
      </ContextProvider>
    </Provider>
  </React.StrictMode>,
);
