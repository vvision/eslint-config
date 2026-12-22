'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const { ESLint } = require('eslint');
const common = require('../configurations/common');
const backend = require('../configurations/backend');
const frontend = require('../configurations/frontend');
const parserOptions = require('../configurations/common/parserOptions');

const presets = [
  ['common', common, 'export default 1;'],
  [
    'backend',
    backend,
    `describe('server', () => {
  it('uses mongo', () => db.collection('items'));
});`
  ],
  [
    'frontend',
    frontend,
    `window.addEventListener('load', () => {
  $('body');
  self.postMessage('ready');
});`
  ]
];

test('presets use latest ECMAScript and module source type', async (t) => {
  for (const [name, preset, code] of presets) {
    await t.test(name, async () => {
      const eslint = new ESLint({
        overrideConfigFile: true,
        overrideConfig: preset
      });
      const [result] = await eslint.lintText(code, { filePath: `${name}.js` });
      const config = await eslint.calculateConfigForFile(`${name}.js`);

      assert.equal(config.languageOptions.sourceType, 'module');
      assert.equal(
        parserOptions.languageOptions.ecmaVersion,
        'latest'
      );
      assert.equal(result.fatalErrorCount, 0);
      assert.deepEqual(
        result.messages.filter((message) => message.ruleId === 'no-undef'),
        []
      );
    });
  }
});
