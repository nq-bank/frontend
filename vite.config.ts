import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Tauri dev expects the Vite dev server on http://localhost:5173 (see src-tauri/tauri.conf.json).
export default defineConfig({
  plugins: [react()],
  // Не очищать терминал: иначе Tauri CLI не покажет предупреждения Rust-сборки.
  clearScreen: false,
  server: {
    port: 5173,
    strictPort: true,
  },
});
