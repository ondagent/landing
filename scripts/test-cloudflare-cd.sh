#!/usr/bin/env bash
# Rehearses scripts/cloudflare-cd.sh with stubbed wrangler and curl: promotion and rollback.
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
mkdir "$tmp/bin"

cat > "$tmp/bin/wrangler" <<'EOF'
#!/usr/bin/env bash
branch=""
while [[ $# -gt 0 ]]; do [[ "$1" == --branch ]] && branch="$2"; shift; done
echo "wrangler $branch" >> "$LOG"
printf '{"type":"pages-deploy-detailed","deployment_id":"id-%s","url":"https://%s.stub.test"}\n' "$branch" "$branch" >> "$WRANGLER_OUTPUT_FILE_PATH"
EOF

cat > "$tmp/bin/curl" <<'EOF'
#!/usr/bin/env bash
args="$*"
echo "curl $args" >> "$LOG"
if [[ "$args" == *api.cloudflare.com* ]]; then
  [[ "$args" == *"-X POST"* ]] && exit 0
  echo '{"result":{"canonical_deployment":{"id":"prev-id"}}}'
  exit 0
fi
if [[ -n "${BROKEN_HOST:-}" && "$args" == *"$BROKEN_HOST"* && "$args" != *"-o /dev/null"* ]]; then echo broken; exit 0; fi
if [[ "$args" == *"-o /dev/null"* ]]; then exit 0; fi
cat "$ROOT/site/index.html"
EOF
chmod +x "$tmp/bin/"*

run() {
  : > "$tmp/log"
  set +e
  env PATH="$tmp/bin:$PATH" LOG="$tmp/log" ROOT="$ROOT" WRANGLER="$tmp/bin/wrangler" SLEEP=0 COMMIT=abc \
    CLOUDFLARE_API_TOKEN=t CLOUDFLARE_ACCOUNT_ID=a PUBLIC_URL=https://public.test "$@" bash "$ROOT/scripts/cloudflare-cd.sh" > "$tmp/out" 2>&1
  rc=$?
  set -e
}
fail() { echo "FAIL: $1"; cat "$tmp/out"; exit 1; }

run
[[ $rc -eq 0 ]] || fail "promotion should succeed"
grep -q "wrangler ci-verify" "$tmp/log" || fail "preview deploy expected"
grep -q "wrangler main" "$tmp/log" || fail "production deploy expected"
if grep -q "rollback" "$tmp/log"; then fail "no rollback expected"; fi

run BROKEN_HOST=ci-verify.stub.test
[[ $rc -ne 0 ]] || fail "bad preview must fail"
if grep -q "wrangler main" "$tmp/log"; then fail "production must not deploy after a bad preview"; fi

run BROKEN_HOST=public.test
[[ $rc -ne 0 ]] || fail "bad public host must fail"
grep -q "deployments/prev-id/rollback" "$tmp/log" || fail "rollback to the previous deployment expected"

run BROKEN_HOST=main.stub.test
[[ $rc -ne 0 ]] || fail "bad unique URL must fail"
grep -q "deployments/prev-id/rollback" "$tmp/log" || fail "bad unique URL must roll back"

echo "ok: promotion and rollback paths"
