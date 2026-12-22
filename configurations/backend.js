'use strict';

const globals = require('globals');
const common = require('./common');

module.exports = [
  ...common,
  {
    languageOptions: {
      globals: {
        ...globals.jest,
        ...globals.mongo,
        ...globals.node
      }
    },
    rules: {
      'global-require': 2,
      'no-console': 0
    }
  }
];
