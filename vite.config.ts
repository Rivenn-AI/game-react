import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Dev server: http://localhost:3000
export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: ["horizontal-courtesy-cams-blog.trycloudflare.com"],
    port: 3000,
  },
});
