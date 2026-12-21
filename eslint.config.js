// https://docs.expo.dev/guides/using-eslint/
const { defineConfig, globalIgnores } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const eslintPluginPrettierRecommended = require('eslint-plugin-prettier/recommended');

// Repository layer (CLAUDE.md): only src/data/ may touch SQLite.
const SQLITE_MESSAGE =
  'Only src/data/ may use expo-sqlite. Go through a repository interface instead.';
// Matches 'expo-sqlite' and subpaths such as 'expo-sqlite/kv-store'.
const SQLITE_SOURCE = '/^expo-sqlite(\\u002F|$)/';

module.exports = defineConfig([
  globalIgnores(['dist/*', '.expo/*', 'expo-env.d.ts']),
  expoConfig,
  eslintPluginPrettierRecommended,
  {
    rules: {
      // import / import type / export ... from
      'no-restricted-imports': [
        'error',
        {
          paths: [{ name: 'expo-sqlite', message: SQLITE_MESSAGE }],
          patterns: [{ group: ['expo-sqlite/*'], message: SQLITE_MESSAGE }],
        },
      ],
      // require() and import(), which no-restricted-imports does not cover
      'no-restricted-syntax': [
        'error',
        {
          selector: `CallExpression[callee.name='require'] > Literal.arguments[value=${SQLITE_SOURCE}]`,
          message: SQLITE_MESSAGE,
        },
        {
          selector: `ImportExpression > Literal.source[value=${SQLITE_SOURCE}]`,
          message: SQLITE_MESSAGE,
        },
      ],
    },
  },
  {
    files: ['src/data/**'],
    rules: {
      'no-restricted-imports': 'off',
      'no-restricted-syntax': 'off',
    },
  },
]);
