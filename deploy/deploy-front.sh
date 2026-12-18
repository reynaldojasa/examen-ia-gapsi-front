#!/usr/bin/env bash
# Despliegue del front a Firebase Hosting.
#
# Requiere:
#   1. firebase-tools instalado (`npm install -g firebase-tools`) y `firebase login`
#   2. sources/app/.env con VITE_GOOGLE_CLIENT_ID y VITE_API_BASE_URL (URL real del Gateway)
#      (Vite incrusta estas variables en el build: cambiarlas exige volver a compilar)
#
# Pasos MANUALES posteriores (no automatizables desde este script):
#   a) Gateway: agregar el origen de Hosting a CORS_ALLOWED_ORIGINS (ver deploy/README.md)
#   b) Google Cloud Console: agregar el origen en "Orígenes autorizados de JavaScript"
#      del Client ID OAuth (ver deploy/README.md)
#
# Uso: bash deploy/deploy-front.sh

set -euo pipefail

# ====== CONFIG ======
PROJECT_ID="examen-ia-gapsi-518117"
# ====================

cd sources/app
npm install
npm run build
cd ../..

firebase deploy --only hosting --project "${PROJECT_ID}"
echo "Front desplegado en: https://${PROJECT_ID}.web.app"
