import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";

// https://vitejs.dev/config/
// `npm run build`         -> normal site in dist/ (for Vercel/Netlify)
// `npm run build:single`  -> one self-contained file in dist-single/index.html
//                            (resume PDF included) that opens by double-clicking
// `npm run build:artifact` -> single file for the Claude preview (resume published beside it)
export default defineConfig(({ mode }) => {
  const single = mode === "single" || mode === "artifact";
  return {
    base: "./",
    plugins: [react(), ...(single ? [viteSingleFile()] : [])],
    build: single
      ? { outDir: mode === "artifact" ? "dist-artifact" : "dist-single", chunkSizeWarningLimit: 5000 }
      : { chunkSizeWarningLimit: 2500 },
  };
});
