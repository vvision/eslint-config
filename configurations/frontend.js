'use strict';

const globals = require('globals');
const common = require('./common');

module.exports = [
  ...common,
  {
    languageOptions: {
      globals: {
        ...globals.amd,
        ...globals.browser,
        ...globals.jquery,
        ...globals.serviceworker
      }
    }
  }
];
