import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from "path"
import vercel from 'vite-plugin-vercel'; // <-- Import the new plugin

export default defineConfig({
  plugins: [react(), vercel()], // <-- Add the plugin here
  vercel: {
    // Optional configuration
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    watch: {
      usePolling: true,
    },
  },
})