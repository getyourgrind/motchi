#!/bin/zsh
# Lädt die Webseite zu Cloudflare Pages hoch: ./hochladen.sh
set -e
cd "${0:A:h}"
D=$(mktemp -d)
cp -R index.html addons.html addons.css addons.js chor.m4a impressum.html datenschutz.html stil.css szene.js motchi.js bilder "$D"
WRANGLER_HIDE_BANNER=true npx wrangler pages deploy "$D" --project-name motchi --branch main --commit-dirty=true
