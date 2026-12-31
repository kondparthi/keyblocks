#!/usr/bin/env bash
# Usage: publish.sh <build folder> <branch>
# Puts a finished build on its own branch, on top of that branch's history, so Hostinger can always "git pull" it.
set -euo pipefail
src="$(cd "$1" && pwd)"
branch="$2"
remote="${REMOTE:-$(git remote get-url origin)}"
work="$(mktemp -d)"
cd "$work"
git init -q -b "$branch"
git remote add origin "$remote"
if [ -n "${GIT_AUTH:-}" ]; then git config http.https://github.com/.extraheader "$GIT_AUTH"; fi
if git ls-remote --exit-code --heads origin "$branch" >/dev/null; then
  git fetch -q --depth 1 origin "$branch"
  git reset -q --hard FETCH_HEAD
  git rm -rqf .
fi
cp -a "$src/." .
git add -A -f
if git rev-parse -q --verify HEAD >/dev/null && git diff --cached --quiet; then echo "$branch: no changes"; exit 0; fi
git -c user.name="github-actions[bot]" -c user.email="41898282+github-actions[bot]@users.noreply.github.com" \
  commit -q -m "Build from ${GITHUB_SHA:-local}"
git push -q origin "HEAD:refs/heads/$branch"
echo "$branch: published"
