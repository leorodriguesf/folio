import eslint from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import tseslint from "typescript-eslint";

export default defineConfig(
  globalIgnores(["dist", "coverage"]),
  eslint.configs.recommended,
  tseslint.configs.strictTypeChecked,
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      // Owner's code-style rules (see AGENTS.md).
      "func-style": ["error", "declaration"],
      "max-params": ["error", 1],
      "max-lines": [
        "error",
        { max: 500, skipBlankLines: true, skipComments: true },
      ],
      "max-lines-per-function": [
        "error",
        { max: 20, skipBlankLines: true, skipComments: true },
      ],
      "max-depth": ["error", 2],
      "@typescript-eslint/explicit-function-return-type": "error",
      "@typescript-eslint/no-explicit-any": "error",
    },
  },
  {
    // Plain JS is outside the tsconfig project, so type-aware rules cannot run on it.
    files: ["**/*.js"],
    extends: [tseslint.configs.disableTypeChecked],
  },
  {
    // Test suites are long describe callbacks by nature.
    files: ["**/*.test.ts"],
    rules: { "func-style": "off", "max-lines-per-function": "off" },
  },
  {
    files: ["*.config.ts"],
    rules: { "@typescript-eslint/explicit-function-return-type": "off" },
  },
);
