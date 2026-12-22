import { defineConfig } from "vite";
import path from "node:path";

// https://vite.dev/config/
export default defineConfig({
  root: path.resolve(import.meta.dirname, "src"),
  base: "/canvas-bridge/",
  build: {
    outDir: "../dist",
    emptyOutDir: true,
  },
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: "serve",
  },
});
