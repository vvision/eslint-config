# @unicoda/eslint-config

Unicoda JavaScript conventions for ESLint 10 and flat config.

## Requirements

- Node.js 20.19+, 22.13+, or 24+
- ESLint 10

## Installation

```sh
npm install --save-dev eslint @unicoda/eslint-config
```

## Usage

The package root exports the backend config. Add it to `eslint.config.js`:

```js
const unicoda = require('@unicoda/eslint-config');

module.exports = [...unicoda];
```

Use the frontend preset when linting browser code:

```js
const frontend = require('@unicoda/eslint-config/configurations/frontend');

module.exports = [...frontend];
```

You can compose the common rules with either environment preset:

```js
const common = require('@unicoda/eslint-config/configurations/common');
const backend = require('@unicoda/eslint-config/configurations/backend');
const frontend = require('@unicoda/eslint-config/configurations/frontend');

module.exports = [
  ...common,
  {
    files: ['server/**/*.js'],
    ...backend.at(-1)
  },
  {
    files: ['client/**/*.js'],
    ...frontend.at(-1)
  }
];
```

All presets use the latest ECMAScript version and module source type. The common
preset includes `eslint:recommended` and Mocha globals; backend and frontend
presets add their respective environment globals.

## Migration from 0.x

Version 1.0 removes legacy `.eslintrc` config support and requires ESLint 10.
Replace `.eslintrc`/`extends` with an `eslint.config.js` as shown above. ESLint
10 also reports additional issues from the updated `eslint:recommended` rules,
tracks JSX references, and reports `eslint-env` comments as errors.
