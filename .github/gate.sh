#!/usr/bin/env bash
# Publishes commits from the private source repository to the public one, only after the company-name check is green.
# Every commit that is new for the public repository is checked: its message, its file names and its added lines.
set -euo pipefail
BRANCH="${BRANCH:?}"; HEAD_SHA="$(git rev-parse HEAD)"
PUBLIC_READ="${PUBLIC_READ:-https://github.com/Toqello/toqello-app.git}"
PUBLIC_PUSH="${PUBLIC_PUSH:-git@github.com:Toqello/toqello-app.git}"
API="${API:-https://app.toqello.com/api/ci/names}"
T="$(mktemp -d)"; trap 'rm -rf "$T"' EXIT

git fetch -q --no-tags "$PUBLIC_READ" '+refs/heads/*:refs/remotes/public/*'
mapfile -t NEW < <(git rev-list --reverse HEAD --not --remotes=public)
echo "New commits for the public repository: ${#NEW[@]}"

if [ "${#NEW[@]}" -gt 0 ]; then
  python3 - "${NEW[@]}" > "$T/gate.json" <<'PY'
import json, subprocess, sys
def git(*a): return subprocess.run(['git', *a], capture_output=True, check=True).stdout.decode('utf-8', 'replace')
out = []
for sha in sys.argv[1:]:
    parents = git('rev-list', '--parents', '-n', '1', sha).split()[1:]
    base = parents[0] if parents else '4b825dc642cb6eb9a060e54bf8d69288fbee4904'
    files, cur = {}, None
    for line in git('diff', '--no-color', '--no-renames', '-U0', base, sha).split('\n'):
        if line.startswith('diff --git '): cur = None; continue
        if line.startswith('+++ '):
            p = line[4:]; cur = None if p == '/dev/null' else (p[2:] if p.startswith('b/') else p)
            if cur is not None: files.setdefault(cur, [])
            continue
        if line.startswith('Binary files '):
            p = line.split(' and ', 1)[-1].rsplit(' differ', 1)[0]
            if p != '/dev/null': files.setdefault(p[2:] if p.startswith('b/') else p, [])
            continue
        if cur is not None and line.startswith('+'): files[cur].append(line[1:])
    for p in git('diff', '--name-only', '--no-renames', base, sha).split('\n'):
        if p: files.setdefault(p, [])
    out.append({'sha': sha, 'msg': git('log', '-1', '--format=%B', sha), 'files': [{'path': p, 'added': a} for p, a in files.items()]})
json.dump({'commits': out}, sys.stdout)
PY
  if [ -n "${TOKEN:-}" ]; then tok="$TOKEN"; else
    tok=$(curl -s -H "Authorization: bearer $ACTIONS_ID_TOKEN_REQUEST_TOKEN" "$ACTIONS_ID_TOKEN_REQUEST_URL&audience=toqello-names" | jq -r '.value // empty')
    echo "::add-mask::$tok"
  fi
  [ -n "$tok" ] || { echo "::error::No identity token for this run. Nothing published."; exit 1; }
  code=000; reason=""
  for i in 1 2 3 4 5; do
    rm -f "$T/out.json"; code=$(curl -s -o "$T/out.json" -w '%{http_code}' -X POST "$API" -H "Authorization: Bearer $tok" -H 'Content-Type: application/json' --data-binary @"$T/gate.json") || code=000
    reason=$(jq -r '.reason // ""' "$T/out.json" 2>/dev/null || echo "")
    case "$code" in 502|503|000) sleep "${GATE_WAIT:-20}"; continue;; esac
    break
  done
  jq '{ok, reason, sha, commits, files, lines, companies_checked, hits, found}' "$T/out.json" 2>/dev/null || true
  if [ "$code" = "409" ] && [ "$reason" = "names" ]; then echo "::error::Company names found in the commits above. Nothing published. Use the client number instead, and rewrite the commits."; exit 1; fi
  [ "$code" = "200" ] || { echo "::error::The name check did not answer (HTTP $code, $reason). Nothing published."; exit 1; }
fi

git push -q "$PUBLIC_PUSH" "$HEAD_SHA:refs/heads/$BRANCH"
echo "Published $HEAD_SHA to $BRANCH."
