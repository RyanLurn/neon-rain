// @ts-check

import { globalIgnores, defineConfig } from "eslint/config";
import perfectionist from "eslint-plugin-perfectionist";
import prettier from "eslint-config-prettier/flat";
import reactHooks from "eslint-plugin-react-hooks";
import jsxA11y from "eslint-plugin-jsx-a11y";
import unicorn from "eslint-plugin-unicorn";
import tseslint from "typescript-eslint";
import js from "@eslint/js";

export default defineConfig(
  globalIgnores([".next/", "next-env.d.ts"]),
  js.configs.recommended,
  tseslint.configs.recommendedTypeChecked,
  {
    languageOptions: {
      parserOptions: {
        tsconfigRootDir: import.meta.dirname,
        projectService: true,
      },
    },
  },
  perfectionist.configs["recommended-line-length"],
  unicorn.configs.recommended,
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
  prettier
);
