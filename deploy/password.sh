#!/usr/bin/env bash
# Sets a new password for the leads page.
read -rsp "New password for the leads page (10 characters or more): " P; echo
[ ${#P} -ge 10 ] || { echo "Too short. Nothing changed."; exit 1; }
case $P in *[\'\"\\\$\`\ \#]*) echo 'Please use only letters, numbers and - _ . ! @'; exit 1 ;; esac
grep -v '^LEADS_PASSWORD=' /etc/empreso.env > /etc/empreso.env.new; echo "LEADS_PASSWORD=$P" >> /etc/empreso.env.new
chown root:empreso /etc/empreso.env.new; chmod 640 /etc/empreso.env.new; mv /etc/empreso.env.new /etc/empreso.env
systemctl restart empreso && echo "Done. Everybody has to sign in again."
