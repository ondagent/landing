#!/usr/bin/env bash
# Continuous delivery of the Onda landing to Cloudflare Pages (Direct Upload project "onda").
# 1. Upload to a throwaway preview branch and verify it byte for byte.
# 2. Upload to production, verify the unique URL and the public host.
# 3. On any production failure, roll back to the deployment that was live before.
# Needs CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID. Runbook: DEPLOY.md.
set -euo pipefail

PROJECT="${PAGES_PROJECT:-onda}"
PUBLIC_URL="${PUBLIC_URL:-https://onda-25v.pages.dev}"
COMMIT="${COMMIT:-$(git rev-parse HEAD)}"
SLEEP="${SLEEP:-5}"
WRANGLER="${WRANGLER:-npx --yes wrangler@4.169.1}"
API="https://api.cloudflare.com/client/v4/accounts/${CLOUDFLARE_ACCOUNT_ID}/pages/projects/${PROJECT}"
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
want="$(shasum -a 256 "$ROOT/site/index.html" | cut -d ' ' -f 1)"
out="$(mktemp)"
trap 'rm -f "$out"' EXIT

api() { curl -fsS -H "Authorization: Bearer ${CLOUDFLARE_API_TOKEN}" "$@"; }

verify() {
  local url="$1" tries="${2:-8}" i got
  for ((i = 1; i <= tries; i++)); do
    got="$(curl -fsS "$url/?cb=$RANDOM$i" 2>/dev/null | shasum -a 256 | cut -d ' ' -f 1 || true)"
    if [[ "$got" == "$want" ]] && curl -fsS -o /dev/null "$url/assets/en/step1-ask.png" && curl -fsS -o /dev/null "$url/assets/es/step1-ask.png"; then
      echo "verified $url"
      return 0
    fi
    sleep "$SLEEP"
  done
  echo "::error::$url does not serve this commit's site"
  return 1
}

deploy() {
  : > "$out"
  WRANGLER_OUTPUT_FILE_PATH="$out" $WRANGLER pages deploy "$ROOT/site" --project-name "$PROJECT" --branch "$1" --commit-hash "$COMMIT" --commit-dirty=true >&2
  jq -rs '[.[] | select(.type == "pages-deploy-detailed")] | last | "\(.deployment_id) \(.url)"' "$out"
}

prev="$(api "$API" | jq -r '.result.canonical_deployment.id // empty')"
[[ -n "$prev" ]] || { echo "::error::no current production deployment to roll back to"; exit 1; }
echo "current production deployment: $prev"

res="$(deploy ci-verify)"
read -r _ preview_url <<< "$res"
verify "$preview_url" || { echo "::error::preview failed; production untouched"; exit 1; }

res="$(deploy main)"
read -r new_id new_url <<< "$res"
echo "new production deployment: $new_id"
if verify "$new_url" && verify "$PUBLIC_URL" 12 && sleep "$SLEEP" && verify "$PUBLIC_URL" 3; then
  echo "deployed $COMMIT as $new_id (previous: $prev)"
  exit 0
fi

echo "::error::verification failed; rolling back to $prev"
api -X POST "$API/deployments/$prev/rollback" > /dev/null
curl -fsS -o /dev/null "$PUBLIC_URL/" && echo "rolled back; public host answers"
exit 1
