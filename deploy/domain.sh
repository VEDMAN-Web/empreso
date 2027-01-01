#!/usr/bin/env bash
# Moves the site to its real address and opens it to Google. Safe to run again. Run as root:
#   deploy/domain.sh <real address> <other addresses that should lead to it>
set -euo pipefail
HOST=${1:?Give the real address, for example empreso.ae}; shift
HERE=$(cd "$(dirname "$0")" && pwd); ENVF=/etc/empreso.env; CONF=/etc/nginx/sites-available/empreso; BACK=$(mktemp)
cp $CONF $BACK
trap 'cp $BACK $CONF; nginx -t -q && systemctl reload nginx; echo "FAILED. The old address still works as before."' ERR

# A certificate for every address that has none yet. The running site is not touched.
NEED=(); for h in "$HOST" "$@"; do [ -d "/etc/letsencrypt/live/$h" ] || NEED+=("$h"); done
if [ ${#NEED[@]} -gt 0 ]; then
  { cat $BACK; printf 'server { listen 80; listen [::]:80; server_name %s; root /var/www/html; }\n' "${NEED[*]}"; } > $CONF
  nginx -t -q; systemctl reload nginx
  for h in "${NEED[@]}"; do
    certbot certonly -q --webroot -w /var/www/html -d "$h" --non-interactive --agree-tos --register-unsafely-without-email --deploy-hook 'systemctl reload nginx'
  done
fi

sed "s/__HOST__/$HOST/g" $HERE/nginx.conf > $CONF
for h in "$@"; do sed "s/__HOST__/$HOST/g; s/__OTHER__/$h/g" $HERE/nginx-other.conf >> $CONF; done
nginx -t -q; systemctl reload nginx
trap - ERR

sed -i "s#^NEXT_PUBLIC_SITE_URL=.*#NEXT_PUBLIC_SITE_URL=https://$HOST#; s#^NEXT_PUBLIC_ALLOW_INDEXING=.*#NEXT_PUBLIC_ALLOW_INDEXING=yes#" $ENVF
flock /run/empreso-update.lock true # let a running build finish first
"$HERE/update.sh" again
echo "Ready: https://$HOST"
