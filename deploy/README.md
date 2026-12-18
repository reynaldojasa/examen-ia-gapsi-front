# Despliegue — Frontend (pendiente de ejecutar)

Build de producción ya verificado: `npm run build` en `sources/app` genera `dist/` sin errores
(ver `ia/dev-fase2.md`).

## Pasos para desplegar (cuando haya cuenta/credenciales GCP)
1. `npm install -g firebase-tools` (si no está instalado)
2. `firebase login`
3. Editar `.firebaserc` con el `project_id` real (el mismo proyecto GCP del backend)
4. Editar `sources/app/.env` con:
   - `VITE_GOOGLE_CLIENT_ID` real (mismo Client ID que usa el Gateway)
   - `VITE_API_BASE_URL` = URL del Gateway ya desplegado en Cloud Run
5. Ejecutar: `bash deploy/deploy-front.sh`
6. Agregar el dominio de Firebase Hosting resultante (`https://<proyecto>.web.app`) a:
   - Orígenes autorizados del Client ID de Google OAuth.
   - `CORS_ALLOWED_ORIGINS` del Gateway (y volver a desplegar el Gateway si cambia).

`firebase.json` ya configurado con rewrite a `index.html` (SPA) y cache-control para assets.
