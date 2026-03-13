// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Forward /api calls to Express backend during dev
      "/api": "http://localhost:5000",
    },
  },
});
