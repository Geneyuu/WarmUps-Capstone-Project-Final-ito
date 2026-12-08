// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
    expoConfig,
    {
        ignores: ['dist/*', '.expo/*'],
    },
    {
        // Lets ESLint understand the "@/..." imports set up in tsconfig.json
        settings: {
            'import/resolver': { typescript: true },
        },
    },
]);
