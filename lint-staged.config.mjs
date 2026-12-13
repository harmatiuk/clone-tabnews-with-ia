import { defineConfig } from "lint-staged/config";

export default defineConfig({
  "*.{js,jsx,mjs,cjs}": ["eslint --fix", "prettier --write"],
  "!(*.{js,jsx,mjs,cjs})": "prettier --ignore-unknown --write",
});
