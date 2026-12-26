import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  build: { rollupOptions: { output: { inlineDynamicImports: true } } }, base: "./", plugins: [react(), tailwindcss()] });
