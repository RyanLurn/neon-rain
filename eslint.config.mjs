// @ts-check

import { globalIgnores, defineConfig } from "eslint/config";
import perfectionist from "eslint-plugin-perfectionist";
import { configs as tseslint } from "typescript-eslint";
import prettier from "eslint-config-prettier/flat";
// eslint-disable-next-line import-x/default
import reactHooks from "eslint-plugin-react-hooks";
import { importX } from "eslint-plugin-import-x";
import jsxA11y from "eslint-plugin-jsx-a11y";
import next from "@next/eslint-plugin-next";
import unicorn from "eslint-plugin-unicorn";
import js from "@eslint/js";

export default defineConfig(
  globalIgnores([".next/", "next-env.d.ts"]),
  js.configs.recommended,
  tseslint.recommendedTypeChecked,
  {
    languageOptions: {
      parserOptions: {
        tsconfigRootDir: import.meta.dirname,
        projectService: true,
      },
    },
  },
  {
    extends: ["import-x/flat/recommended", "import-x/flat/typescript"],
    /** @type {any} */
    plugins: {
      "import-x": importX,
    },
  },
  perfectionist.configs["recommended-line-length"],
  unicorn.configs.recommended,
  {
    rules: {
      "unicorn/no-useless-undefined": "off",
      "unicorn/no-null": "off",
    },
  },
  {
    plugins: {
      "react-hooks": reactHooks,
    },
    extends: ["react-hooks/recommended-latest"],
    files: ["**/*.{ts,tsx}"],
  },
  {
    ...jsxA11y.flatConfigs.recommended,
    files: ["**/*.{ts,tsx}"],
  },
  {
    /** @type {any} */
    rules: {
      // eslint-disable-next-line import-x/no-named-as-default-member
      ...next.configs.recommended.rules,
      // eslint-disable-next-line import-x/no-named-as-default-member
      ...next.configs["core-web-vitals"].rules,
    },
    /** @type {any} */
    plugins: {
      "@next/next": next,
    },
    files: ["**/*.{ts,tsx}"],
  },
  prettier
);
