#!/usr/bin/env bash
# Despliegue del front a Firebase Hosting.
# NO SE EJECUTA AUTOMÁTICAMENTE — requiere:
#   1. firebase-tools instalado (`npm install -g firebase-tools`)
#   2. `firebase login`
#   3. Reemplazar "TU-PROYECTO-GCP" en .firebaserc por el proyecto real
#   4. .env de sources/app con VITE_GOOGLE_CLIENT_ID y VITE_API_BASE_URL (URL real del Gateway)
#
# Uso: bash deploy/deploy-front.sh

set -euo pipefail

cd sources/app
npm install
npm run build
cd ../..

firebase deploy --only hosting
