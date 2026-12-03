import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { basename } from "node:path";
import { defineConfig, type Plugin } from "vitest/config";

// Next.js turns static image imports into StaticImageData objects; Vite only
// gives a URL string, which breaks next/image (e.g. placeholder="blur").
// Mirror the stub next/jest used to provide.
const staticImageStub = (): Plugin => ({
  name: "static-image-stub",
  enforce: "pre",
  load(id) {
    const file = id.split("?")[0];
    if (!/\.(png|jpe?g|gif|webp|avif|ico|bmp)$/i.test(file)) return null;
    const data = {
      src: `/${basename(file)}`,
      height: 24,
      width: 24,
      blurDataURL: "data:image/png;base64,imagedata",
    };
    return `export default ${JSON.stringify(data)};`;
  },
});

export default defineConfig({
  plugins: [react(), staticImageStub()],
  // Tests don't need Tailwind; skip loading postcss.config.mjs.
  css: { postcss: {} },
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./setupTests.ts"],
    include: ["src/**/*.test.{ts,tsx}"],
    clearMocks: true,
    coverage: {
      enabled: true,
      provider: "v8",
      reportsDirectory: "coverage",
      include: ["src/{components,hooks,lib,store,utils}/**/*.{ts,tsx}"],
      exclude: [
        "src/**/*.test.{ts,tsx}",
        "src/components/ui/*.{ts,tsx}",
      ],
    },
  },
});
