import path from "path";
import tsconfigPaths from "vite-tsconfig-paths";
import { defineConfig } from "vite";
import { externalizeDeps } from "vite-plugin-externalize-deps";

const target = process.env.BUILD_TARGET;

const isBrowser = target === "browser";
const isServer = target === "server";
const isSupport = target === "support";

const config = defineConfig({
  build: {
    cssMinify: true,
    lib: {
      entry: isBrowser
        ? path.join("src", "browser.ts")
        : isServer
        ? path.join("src", "server.ts")
        : path.join("src", "support.ts"),
      fileName: () => (isSupport ? "support.js" : "litest.js"),
      formats: ["es"],
      name: "Litest",
    },
    outDir: isBrowser
      ? path.join("dist", "browser")
      : isServer
      ? path.join("dist", "server")
      : path.join("dist", "support"),
    minify: true,
    reportCompressedSize: true,
    rollupOptions: {
      output: {
        globals: {},
        ...(isBrowser || isServer ? { inlineDynamicImports: true } : {}),
      },
    },
    sourcemap: true,
  },
  plugins: [...(isServer ? [externalizeDeps()] : []), tsconfigPaths()],
});

export default config;
