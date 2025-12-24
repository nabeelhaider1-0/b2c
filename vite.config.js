import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    // proxy: {
    //   "/revolut-api": {
    //     target: "https://sandbox-merchant.revolut.com",
    //     changeOrigin: true,
    //     secure: false,
    //     rewrite: (path) => path.replace(/^\/revolut-api/, ""),
    //   },
    // },
    host: true, // Exposes the network
    port: 5173, // Change if needed
  },
});
