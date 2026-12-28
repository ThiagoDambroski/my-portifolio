import { defineConfig, transformWithEsbuild } from "vite";

export default defineConfig({
  plugins: [{
    name: "react-js",
    enforce: "pre",
    transform(code, id) {
      if (/\/src\/.*\.jsx?$/.test(id)) {
        return transformWithEsbuild(code, id, { loader: "jsx", jsx: "automatic" });
      }
    }
  }],
  optimizeDeps: { esbuildOptions: { loader: { ".js": "jsx" } } }
});
