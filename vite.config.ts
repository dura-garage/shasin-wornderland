import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Relative base: works under any GitHub Pages repository name (routing uses the URL hash).
export default defineConfig({ base: "./", plugins: [react(), tailwindcss()] });
