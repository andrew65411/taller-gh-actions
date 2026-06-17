// Configuración plana de ESLint (ESLint 9+).
export default [
  {
    files: ['**/*.js'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
    },
    rules: {
      'no-unused-vars': 'warn',
      'no-undef': 'off',
      semi: ['error', 'always'],
    },
  },
];
