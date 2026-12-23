#!/usr/bin/env bash
# First setup on the server. Safe to run again. Run as root:
#   curl -fsSL https://raw.githubusercontent.com/VEDMAN-Web/empreso/main/deploy/setup.sh | bash -s -- <address of the site>
set -euo pipefail
HOST=${1:?Give the address of the site, for example www.example.com}
BASE=/opt/empreso; ENVF=/etc/empreso.env

command -v nginx certbot git node >/dev/null || { echo "nginx, certbot, git and node are needed"; exit 1; }
id empreso >/dev/null 2>&1 || useradd --system --create-home --home $BASE/home --shell /usr/sbin/nologin empreso
mkdir -p $BASE/releases
[ -d $BASE/repo ] || git clone -q https://github.com/VEDMAN-Web/empreso.git $BASE/repo
git -C $BASE/repo pull -q --ff-only

# The password is made here and stays here. Change it with: empreso-password
if [ ! -f $ENVF ]; then
  umask 077
  { echo "NEXT_PUBLIC_SITE_URL=https://$HOST"; echo "NEXT_PUBLIC_ALLOW_INDEXING=no"; echo "MONGODB_URI=${MONGODB_URI:-mongodb://127.0.0.1:27017}"; echo "MONGODB_DB=empreso"
    echo "LEADS_PASSWORD=$(openssl rand -hex 16)"; echo "PORT=3031"; } > $ENVF
  umask 022
fi
chown root:empreso $ENVF; chmod 640 $ENVF

install -m 755 $BASE/repo/deploy/password.sh /usr/local/bin/empreso-password
cp $BASE/repo/deploy/empreso.service $BASE/repo/deploy/empreso-update.service $BASE/repo/deploy/empreso-update.timer /etc/systemd/system/
systemctl daemon-reload; systemctl enable -q empreso

# HTTPS first, then the site
CONF=/etc/nginx/sites-available/empreso
if [ ! -d "/etc/letsencrypt/live/$HOST" ]; then
  printf 'server { listen 80; listen [::]:80; server_name %s; root /var/www/html; }\n' "$HOST" > $CONF
  ln -sfn $CONF /etc/nginx/sites-enabled/empreso
  nginx -t -q && systemctl reload nginx
  certbot certonly -q --webroot -w /var/www/html -d "$HOST" --non-interactive --agree-tos --register-unsafely-without-email --deploy-hook 'systemctl reload nginx'
fi
sed "s/__HOST__/$HOST/g" $BASE/repo/deploy/nginx.conf > $CONF
ln -sfn $CONF /etc/nginx/sites-enabled/empreso
nginx -t -q && systemctl reload nginx

$BASE/repo/deploy/update.sh
systemctl enable -q --now empreso-update.timer
echo "Ready: https://$HOST"
