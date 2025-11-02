import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    setupFiles: ["./vitest.setup.ts"],
    include: ["tests/**/*.{test,spec}.{ts,tsx,js}"],
    exclude: ["dist/**", "node_modules/**"],
    testTimeout: 30000, // 30s
    hookTimeout: 30000,
  },
});
