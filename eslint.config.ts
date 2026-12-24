import js from "@eslint/js";
import { globalIgnores } from "eslint/config";
import pluginVue from "eslint-plugin-vue";
import globals from "globals";
import prettierRecommended from "eslint-plugin-prettier/recommended";
import {
  defineConfigWithVueTs,
  vueTsConfigs,
} from "@vue/eslint-config-typescript";

// Later entries override earlier ones
export default defineConfigWithVueTs(
  // Skip generated output
  globalIgnores(["**/dist/**", "**/coverage/**"]),

  // Make Node globals such as process and __dirname available
  {
    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
  },

  // JavaScript baseline
  js.configs.recommended,
  // Vue 3 rules; "recommended" already includes "base" and "essential"
  pluginVue.configs["flat/recommended"],
  // TypeScript recommended rules
  vueTsConfigs.recommended,

  // Project overrides for Vue, TypeScript and JavaScript files
  {
    files: ["**/*.vue", "**/*.ts", "**/*.js"],
    rules: {
      // Prettier handles indentation
      indent: "off",
      // Prettier handles attribute wrapping
      "vue/max-attributes-per-line": "off",
      // Prettier handles script indentation
      "vue/script-indent": "off",
      // Allow require(); this is the new name for no-var-requires
      "@typescript-eslint/no-require-imports": "off",
    },
  },

  // Extra override for plain JavaScript files
  {
    files: ["**/*.js"],
    rules: {
      // Plain JavaScript can't declare return types
      "@typescript-eslint/explicit-function-return-type": "off",
    },
  },

  // Keep Prettier last; this also sets "prettier/prettier" to "error"
  prettierRecommended
);
