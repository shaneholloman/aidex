import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globals: true,
    environment: "node",
    // The tests start the CLI synchronously and load the live model list.
    // Vitest 5 applies the default limit of 5 s to synchronous tests, Vitest 2 did not.
    testTimeout: 60_000,
    coverage: {
      provider: "v8",
      reporter: ["text", "json", "html"],
      exclude: ["**/node_modules/**", "**/dist/**", "**/test/**"],
    },
  },
});
