# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.0.0] - 2026-12-22

### Breaking Changes

- Replace legacy `.eslintrc` presets with flat-config arrays; consumers must migrate to `eslint.config.js`.
- Require ESLint 10 and set `ecmaVersion` to `latest` with module source type.
- Require Node.js 20.19+, 22.13+, or 24+.

### Changed

- Use ESLint 10's updated `eslint:recommended` rules, including `no-unassigned-vars`, `no-useless-assignment`, and `preserve-caught-error`.
- Configure backend and frontend globals using flat config.
- ESLint 10 now tracks JSX references, reports `globalThis` shadowing, and rejects `eslint-env` comments.
- Document installation, preset composition, and migration from 0.x.

