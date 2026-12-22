'use strict';

const js = require('@eslint/js');
const possibleErrors = require('./possibleErrors');
const bestPractices = require('./bestPractices');
const variables = require('./variables');
const style = require('./style');
const env = require('./env');
const globals = require('./globals');
const parserOptions = require('./parserOptions');

module.exports = [
  js.configs.recommended,
  possibleErrors,
  bestPractices,
  variables,
  style,
  env,
  globals,
  parserOptions
];
