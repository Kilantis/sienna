import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Builds the demonstration application. The library itself is consumed as
// source: both applications import `src/index.ts` and the stylesheets.
export default defineConfig({
  plugins: [react()],
  resolve: { dedupe: ["react", "react-dom"] },
  server: { host: true, port: 5173 },
  build: { outDir: "dist", emptyOutDir: true },
});
