import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
// biome-ignore lint/style/useNodejsImportProtocol: Needed
import path from "path";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rolldownOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules")) {
            if (id.includes("@tanstack")) {
              return "tanstack";
            }
            if (id.includes("zod")) {
              return "zod";
            }
            return "vendor";
          }

          if (id.includes("/child-forms/step-one-form.tsx")) {
            return "step-one";
          }

          if (id.includes("generic.tsx")) {
            return "generic";
          }

          if (id.includes("schema.ts")) {
            return "schema";
          }

          if (id.includes("/child-forms/step-two-form.tsx")) {
            return "step-two";
          }
        },
      },
    },
  },
});
