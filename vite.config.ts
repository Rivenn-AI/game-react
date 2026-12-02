import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite — CRA (react-scripts) o'rniga keladigan zamonaviy build tool.
// Dev server: http://localhost:3000
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
  },
});
