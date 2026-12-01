// Reglas de ESLint del proyecto SkateZone
const js = require('@eslint/js');
const globals = require('globals');

module.exports = [
  js.configs.recommended,
  {
    files: ['**/*.js', '**/*.jsx'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'commonjs',
      globals: { ...globals.node, ...globals.browser },
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    rules: {
      camelcase: 'error', // variables y funciones en camelCase
      'new-cap': ['error', { capIsNewExceptions: ['Router'] }], // clases con mayúscula
      'no-var': 'error', // usar const o let
      'prefer-const': 'error', // const si el valor no cambia
      eqeqeq: 'error', // comparar con === y !==
      'no-unused-vars': 'error', // no dejar variables sin usar
      'no-console': ['warn', { allow: ['error'] }], // solo console.error
      curly: 'error', // llaves siempre en if, for y while
      'max-len': ['warn', { code: 100 }], // líneas de máximo 100 caracteres
    },
  },
  {
    files: ['web/**/*.jsx'],
    languageOptions: { sourceType: 'module' },
  },
];
