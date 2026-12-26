#!/usr/bin/env bash
# Puts the site on Firebase Hosting. Run it in Google Cloud Shell, where you are already signed in.
#   bash scripts/deploy.sh PROJECT_ID          test link that expires in 7 days
#   bash scripts/deploy.sh PROJECT_ID live     public link, asks before it goes live
set -euo pipefail
cd "$(dirname "$0")/.."
project="${1:-}"; mode="${2:-test}"
if [[ ! "$project" =~ ^[a-z][a-z0-9-]{4,28}[a-z0-9]$ ]] || [[ "$mode" != test && "$mode" != live ]]; then
  echo "Use: bash scripts/deploy.sh PROJECT_ID [live]"; exit 1
fi
firebase() { if command -v firebase >/dev/null; then command firebase "$@"; else npx --yes firebase-tools "$@"; fi; }

node -e 'const [a,b]=process.versions.node.split(".").map(Number);if(!(a>22||(a===22&&b>=12)||(a===20&&b>=19))){console.error("Node "+process.version+" is too old. Run: nvm install 22");process.exit(1)}'
npm ci
npm test
SITE_URL="https://$project.web.app/" npm run build
if [[ "$mode" == live ]]; then
  read -r -p "Make https://$project.web.app public now? Type yes: " answer
  [[ "$answer" == yes ]] || { echo "Stopped. Nothing went live."; exit 1; }
  firebase deploy --only hosting --project "$project"
else
  firebase hosting:channel:deploy test --expires 7d --project "$project"
fi
