import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // The consuming applications use their own React instance; dedupe keeps the
  // demo and the tests on one copy too.
  resolve: { dedupe: ["react", "react-dom"] },
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: ["src/testing/setup.ts"],
    include: ["src/**/*.test.tsx", "src/**/*.test.ts"],
    globals: false,
  },
});
