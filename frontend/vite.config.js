import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" : le build fonctionne aussi sur GitHub Pages ou dans un sous-dossier.
export default defineConfig({
  plugins: [react()],
  base: "./",
});
