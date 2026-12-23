#!/usr/bin/env bash
# Runs on the server every two minutes. When GitHub main has a new version, it builds that version
# next to the running one and switches over. If something fails, the old version keeps running.
set -uo pipefail
BASE=/opt/empreso; ENVF=/etc/empreso.env
exec 9>/run/empreso-update.lock; flock -n 9 || exit 0
git -C $BASE/repo pull -q --ff-only || exit 1
NEW=$(git -C $BASE/repo rev-parse --short=10 HEAD)
[ "$NEW" = "$(cat $BASE/tried 2>/dev/null)" ] && [ "${1:-}" != again ] && exit 0
echo "$NEW" > $BASE/tried
fail() { echo "FAILED: $*. The running version was not touched."; exit 1; }
set -a; . $ENVF; set +a

REL=$BASE/releases/$NEW
rm -rf "$REL"; mkdir -p "$REL"; git -C $BASE/repo archive HEAD | tar -x -C "$REL"; chown -R empreso: "$REL"; cd "$REL"
as() { sudo -u empreso --preserve-env=PATH,NEXT_PUBLIC_SITE_URL,NEXT_PUBLIC_ALLOW_INDEXING env HOME=$BASE/home NEXT_TELEMETRY_DISABLED=1 "$@"; }
as npm ci --no-audit --no-fund --loglevel=error || fail packages
as npm run -s build || fail build
as cp -r public .next/standalone/public
as cp -r .next/static .next/standalone/.next/static

OLD=$(readlink $BASE/live || true)
ln -sfn "$REL/.next/standalone" $BASE/live
systemctl restart empreso
for _ in $(seq 1 20); do
  sleep 1
  curl -sf -o /dev/null "http://127.0.0.1:$PORT/" && { echo "Live: $NEW"; rm -rf "$REL/node_modules"; ls -dt $BASE/releases/* | tail -n +4 | xargs -r rm -rf; exit 0; }
done
[ -n "$OLD" ] && ln -sfn "$OLD" $BASE/live && systemctl restart empreso
fail "the new version did not answer, went back to the old one"
