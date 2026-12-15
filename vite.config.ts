import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: '/play/wordezy-scramble/', // served at bgameworld.com/play/wordezy-scramble/ (see worker.js)
  plugins: [react()],
});
