// ESLint: the rules that catch real bugs, not formatting. Prettier owns layout, so nothing here
// disagrees with it and `npm run format` never fights `npm run lint`.
//
// Two kinds of code live in this project: what Node runs (serve.js, the build scripts, the tests, the
// Playwright configs) and what the browser runs (the page's own script, a service worker). Each gets
// its own globals, so `document` is a name in one and a mistake in the other.
const js = require('@eslint/js');
const globals = require('globals');

// On top of the recommended set, the rules kept on deliberately: each one has caught a real bug in a
// real project. Formatting rules are absent on purpose.
const bugRules = {
  eqeqeq: ['error', 'always', { null: 'ignore' }],
  'no-dupe-keys': 'error',
  'no-eval': 'error',
  'no-fallthrough': 'error',
  'no-undef': 'error',
  'no-unreachable': 'error',
  // ignoreRestSiblings: dropping a key with `const { a, ...rest } = obj` is deliberate, not a leftover.
  'no-unused-vars': [
    'error',
    { argsIgnorePattern: '^_', caughtErrors: 'none', ignoreRestSiblings: true },
  ],
};

module.exports = [
  {
    ignores: [
      '_site/',
      'node_modules/',
      'playwright-report/',
      'test-results/',
      'lighthouse-reports/',
      '.lighthouseci/',
    ],
  },
  js.configs.recommended,
  {
    // Node: the server, the build, the tests, the configs.
    files: ['**/*.js'],
    ignores: ['app.js', 'sw.js', 'src/**/*.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'commonjs',
      globals: { ...globals.node },
    },
    rules: bugRules,
  },
  {
    // The browser: add each new file the page loads to this list.
    files: ['app.js', 'sw.js', 'src/**/*.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'script',
      globals: { ...globals.browser, ...globals.serviceworker },
    },
    rules: bugRules,
  },
];
