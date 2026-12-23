import { cloudflare } from "@cloudflare/vite-plugin";
import { defineConfig } from "vite";
import path from "node:path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [cloudflare()],
  root: path.resolve(import.meta.dirname, "src"),
  build: {
    outDir: "../dist",
    emptyOutDir: true,
  },
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: "serve",
  },
});
