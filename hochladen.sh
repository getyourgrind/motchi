#!/bin/zsh
# Lädt die Webseite zu Cloudflare Pages hoch: ./hochladen.sh
set -e
cd "${0:A:h}"
./uebersetzen.py
D=$(mktemp -d)
cp -R en index.html addons.html addons.css addons.js chor.m4a impressum.html datenschutz.html stil.css szene.js motchi.js bilder "$D"
# Browser behalten Design und Skripte stundenlang. Mit der Nummer aus dem Inhalt laden sie nach jeder Änderung sofort neu.
for f in "$D"/*.css "$D"/*.js; do
  n=${f:t} v=$(shasum -a 256 "$f" | cut -c1-10)
  perl -pi -e "s/(href|src)=\"(\/?)\Q$n\E\"/\$1=\"\$2$n?v=$v\"/g" "$D"/*.html "$D"/en/*.html
done
! grep -nE '(href|src)="[^":?]+\.(css|js)"' "$D"/*.html "$D"/en/*.html || { echo "Nummer fehlt, nichts hochgeladen."; exit 1; }
[[ -z $PROBE ]] || { grep -hoE '(href|src)="[^"]+\.(css|js)[^"]*"' "$D"/*.html "$D"/en/*.html; exit 0; }
WRANGLER_HIDE_BANNER=true npx wrangler pages deploy "$D" --project-name motchi --branch main --commit-dirty=true
