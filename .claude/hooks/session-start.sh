#!/usr/bin/env bash
# SessionStart hook: bring this checkout up to date with origin/main and tell the session what it has.
# Output goes into the new session's context. Never fails the session start.
cd "${CLAUDE_PROJECT_DIR:-$(dirname "$0")/../..}" 2>/dev/null || exit 0
git rev-parse --is-inside-work-tree >/dev/null 2>&1 || exit 0

branch=$(git rev-parse --abbrev-ref HEAD 2>/dev/null)
fetched=yes
T=""; command -v timeout >/dev/null && T="timeout 20"
GIT_TERMINAL_PROMPT=0 $T git fetch --quiet origin 2>/dev/null || fetched=no
dirty=$(git status --porcelain --untracked-files=no | wc -l | tr -d ' ')

note=""
if [ "$fetched" = no ]; then
  note="Could not reach GitHub (offline or not signed in); working from the local copy."
elif [ "$branch" = main ] && [ "$dirty" = 0 ]; then
  if git merge --ff-only --quiet origin/main >/dev/null 2>&1; then note="Pulled the latest main."; else note="main has diverged from origin/main; ask before merging."; fi
elif [ "$branch" = main ]; then
  note="main has $dirty uncommitted change(s), so it was NOT pulled. Ask the user before pulling."
else
  behind=$(git rev-list --count HEAD..origin/main 2>/dev/null || echo "?")
  note="On branch $branch, $behind commit(s) behind origin/main. Not pulled automatically."
fi

echo "temporal-design repo status: $note"
echo "Now at $(git log -1 --format='%h %s (%cr)' 2>/dev/null) on $branch."
echo "Read CLAUDE.md first; it lists the docs to load (style-dna, dos-and-donts) and the working rules."
exit 0
