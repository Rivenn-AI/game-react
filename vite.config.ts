import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: ["horizontal-courtesy-cams-blog.trycloudflare.com"],
    port: 3000,
  },
});
