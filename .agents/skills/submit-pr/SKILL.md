---
name: submit-pr
description: >-
  End-to-end workflow for creating and submitting a GitHub pull request in the
  Trainiac repository. Use this skill whenever the user asks to submit, open,
  or create a PR, or to prepare current changes for review.
---

# Submit Pull Request

Follow this workflow to prepare, verify, and open a pull request on GitHub.

## 1. Check Branch and Diff

1. Run `git status` and `git branch --show-current`.
2. Never commit or push directly to `main`.
   - If currently on `main`, create a descriptive feature branch first (e.g., `git checkout -b <short-topic>`).
3. Inspect the changes (`git diff` and `git log origin/main..HEAD --oneline`) to confirm everything is scoped to this PR, with no stray debug code, temporary files, or secrets.

## 2. Run Pre-Submission Checks

Follow the [presubmit](../presubmit/SKILL.md) skill and resolve any failures before committing or pushing. Keep the verification summary to include in the PR description.

## 3. Commit Changes

If there are uncommitted changes intended for the PR:

1. Stage only the intended files (avoid `git add -A` when untracked files may be unrelated).
2. Write a concise, imperative commit message explaining what changed and why.

## 4. Prepare PR Title and Description

- **Title:** Keep it concise and imperative, following the repo's `[Area] Summary` convention (e.g., `[Station] Add terminus node rendering`, `[Cleanup] Fix ESLint config`).
- **Body:** Base the description on the full branch diff against `main` (not only the latest commit):

  ```markdown
  ## Summary
  - <Concise bullets describing what changed and why>

  ## Verification
  - <Commands run and their results, e.g., `npx vitest run`, `npm run build`>
  - <Visual/manual checks performed, if applicable>
  ```

## 5. Push and Create the Pull Request

1. Push the branch to `origin` as its own command:
   ```bash
   git push -u origin <branch-name>
   ```
2. Open the pull request against `main` using the GitHub plugin's `gh` CLI (add `--draft` if the user requested a draft PR):
   ```bash
   gh pr create --base main --head <branch-name> --title "<title>" --body "<body>"
   ```
   - If a PR already exists for the current branch, report its URL and update it only if asked.
3. Return the PR URL along with a short summary of the changes and verification checks run.
