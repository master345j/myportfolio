```javascript
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "/myportfolio/",
  build: {
    rollupOptions: {
      output: {
        inlineDynamicImports: true
      }
    }
  },
  plugins: [react(), tailwindcss()]
});
```
