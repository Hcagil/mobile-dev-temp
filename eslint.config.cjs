// eslint.config.cjs
const { defineConfig, globalIgnores } = require("eslint/config");
// Expo'nun flat preset'i (React Native + TS için)
const expo = require("eslint-config-expo/flat");
// Prettier'ı ESLint'e entegre eden önerilen ayar (recommended)
const prettierRecommended = require("eslint-plugin-prettier/recommended");

module.exports = defineConfig([
  // .eslintignore yerine: (ignore patterns)
  globalIgnores([
    "**/node_modules/**",
    "**/dist/**",
    "**/build/**",
    "**/coverage/**",
    "**/.expo/**",
    "**/.expo-shared/**",
    "**/android/**",
    "**/ios/**",
  ]),

  // Expo kurallar seti (rules)
  expo,

  // Node tabanlı config dosyaları için örnek (opsiyonel)
  {
    files: ["babel.config.js", "metro.config.js", "app.config.*"],
    languageOptions: {
      ecmaVersion: 2023,
      sourceType: "module",
      globals: {
        __dirname: "readonly",
        module: "readonly",
        require: "readonly",
        process: "readonly",
      },
    },
  },

  // Prettier'ı en sonda etkinleştir (format kural çakışmalarını kapatır)
  prettierRecommended,
]);
