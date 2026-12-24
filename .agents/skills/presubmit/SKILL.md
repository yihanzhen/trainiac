---
name: presubmit
description: >-
  Run pre-submission verification checks for the Trainiac repository (proto
  codegen, unit tests, typecheck/build, and lint). Use this skill whenever
  verifying changes before committing, opening a pull request, or when the user
  asks to run presubmit or pre-submission checks.
---

# Presubmit Verification

Run the checks below and fix any failures before committing or submitting a pull request.

## 1. Protobuf Codegen (Conditional)

If any `lib/model/*.proto` file has changed:

```bash
npx buf generate
```

Verify that all generated files under `lib/model/gen/` are up to date and included in the change.

## 2. Unit Tests

```bash
npx vitest run
```

All test suites must pass.

## 3. Typecheck and Production Build

```bash
npm run build
```

Both TypeScript compilation (`tsc -b`) and the Vite production bundle (`vite build`) must succeed cleanly.

## 4. Lint

```bash
npm run lint
```

Fix any lint errors introduced by the change. *(If lint is currently broken on `main` for unrelated files, note that clearly in the verification summary until fixed.)*

## Reporting Results

Summarize each check executed and its outcome (pass/fail/skipped with reason) so it can be included directly in a PR description or review summary.
