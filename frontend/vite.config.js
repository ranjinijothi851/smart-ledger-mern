import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/items": "http://localhost:5000",
      "/bills": "http://localhost:5000",
      "/credits": "http://localhost:5000",
    },
  },
});