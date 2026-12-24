import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // The lazily loaded 3D chunk (three.js + R3F) is expected to exceed the default.
    chunkSizeWarningLimit: 1200,
  },
});
