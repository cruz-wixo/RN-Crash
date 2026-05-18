const { FlatCompat } = require('@eslint/eslintrc');

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

module.exports = [
  {
    ignores: [
      'android/app/build/**',
      'ios/build/**',
      'ios/Pods/**',
      'node_modules/**',
      'coverage/**',
    ],
  },
  ...compat.config({
    root: true,
    extends: ['@react-native'],
  }),
  {
    rules: {
      'react/react-in-jsx-scope': 'off',
    },
  },
];
