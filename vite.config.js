import { defineConfig } from "vite";
import path from "path";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";   // ← add this line

export default defineConfig({
  plugins: [react(), tailwindcss()],        // ← add tailwindcss() here
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});