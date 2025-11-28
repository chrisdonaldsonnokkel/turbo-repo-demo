import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    host: "127.0.0.1", // Listen on localhost only (no macOS permission needed)
  },
  optimizeDeps: {
    include: ["@nokkel/todo-domain"],
  },
});
