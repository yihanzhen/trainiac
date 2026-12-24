# Agent Guidelines

## Git Branching Workflow

Before making file edits for any new task or workflow (unless the branching choice has already been confirmed earlier in the current conversation thread):

1. Check the current branch and working tree (`git branch --show-current` and `git status`).
2. **Ask the user** whether to continue on the current branch or create a new branch—do not assume or switch branches silently.
   - If there are existing uncommitted changes, mention them when asking.
3. When the user chooses to create a **new branch**, start from an up-to-date `main`:
   ```bash
   git checkout main
   git pull
   git checkout -b <branch-name>
   ```
   - Never commit or push directly to `main`.

## Workspace Skills

- [presubmit](.agents/skills/presubmit/SKILL.md): Run pre-submission verification checks (proto codegen, unit tests, build, lint).
- [submit-pr](.agents/skills/submit-pr/SKILL.md): Prepare, verify, push, and open a GitHub pull request.
