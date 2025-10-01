/** @type {import('eslint').Linter.Config} */
module.exports = {
  root: true,
  extends: ['expo'], // Expo için hazır kurallar (React, React Hooks, RN)
  parserOptions: {
    ecmaVersion: 2023,
    sourceType: 'module',
  },
  ignorePatterns: ['dist/', 'build/', 'node_modules/'],
};
