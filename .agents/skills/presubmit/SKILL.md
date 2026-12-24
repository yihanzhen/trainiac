---
name: presubmit
description: >-
  Run pre-submission verification checks for the Trainiac repository (proto
  codegen, unit tests, typecheck/build, lint, and human-reviewed visual
  verification on /playground). Use this skill whenever verifying changes
  before committing, opening a pull request, or when the user asks to run
  presubmit or pre-submission checks.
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

All lint checks must pass with zero errors.

## 5. Visual Verification on `/playground` (Requires Human Review)

`src/App.tsx` serves the visual test fixtures under `impl/playground/` at `/playground`. Run this step whenever changes affect rendering, geometry/math, SVG/CSS styling, UI components, `view.proto`/`model.proto`, or `impl/` fixtures (or when explicitly requested):

1. **Start the dev server** (`npm run dev`, running as a background daemon) if it is not already running, and note its local URL (typically `http://localhost:5173/playground`).
2. **Open `/playground` in the browser subagent** to verify that the page renders cleanly and capture a screenshot of all playground cards.
3. **Save the captured screenshot to `impl/playground/screenshot.png`** so it is committed with the PR (enabling GitHub's built-in visual image diff) and embedded directly at PR creation time.
4. **Prompt the human author to inspect `/playground`:**
   - Share the live local URL (`http://localhost:5173/playground`) and a link to `impl/playground/screenshot.png`.
   - **Pause and wait for the author's visual sign-off** before committing and opening the PR (do not skip human approval for visual changes).

## Reporting Results

Summarize each check executed and its outcome (pass/fail/skipped with reason, plus human visual sign-off status when applicable) so it can be included directly in a PR description or review summary.
