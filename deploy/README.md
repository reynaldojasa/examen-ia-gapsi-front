# Despliegue — Frontend (Firebase Hosting)

**Estado: desplegado** en https://examen-ia-gapsi-518117.web.app (también responde en
https://examen-ia-gapsi-518117.firebaseapp.com). El build apunta al Gateway de producción
(`https://task-manager-gateway-90450759479.us-central1.run.app`).

## Pasos para desplegar
1. `npm install -g firebase-tools` y `firebase login` (una sola vez).
2. Verificar `.firebaserc` (proyecto `examen-ia-gapsi-518117`) y `sources/app/.env`:
   - `VITE_GOOGLE_CLIENT_ID` — Client ID OAuth de Google (el mismo que usa el Gateway).
   - `VITE_API_BASE_URL` — URL del Gateway en Cloud Run.
   Vite **incrusta** estas variables al compilar: si cambian, hay que volver a hacer `npm run build`.
3. `bash deploy/deploy-front.sh` (instala, compila y corre `firebase deploy --only hosting`).

## Pasos manuales posteriores (obligatorios, sin ellos el login/las llamadas fallan)

### a) CORS del Gateway
El Gateway solo acepta peticiones de los orígenes listados en `CORS_ALLOWED_ORIGINS`:
```bash
gcloud run services update task-manager-gateway \
  --project=examen-ia-gapsi-518117 --region=us-central1 \
  --update-env-vars="^@^CORS_ALLOWED_ORIGINS=http://localhost:5173,https://examen-ia-gapsi-518117.web.app,https://examen-ia-gapsi-518117.firebaseapp.com"
```
(`^@^` = separador alterno, porque el valor contiene comas.) Verificado con un preflight
`OPTIONS` real: responde `access-control-allow-origin: https://examen-ia-gapsi-518117.web.app`.

### b) Orígenes autorizados del Client ID de Google
Google Cloud Console → APIs y servicios → Credenciales → el Client ID OAuth →
**Orígenes autorizados de JavaScript** → agregar:
- `https://examen-ia-gapsi-518117.web.app`
- `https://examen-ia-gapsi-518117.firebaseapp.com`

Sin esto, el botón "Acceder con Google" falla en producción (el origen no está autorizado),
aunque funcione en `localhost:5173`. Este paso solo puede hacerse desde la consola web: no hay
API/CLI de `gcloud` para editar los orígenes de un Client ID OAuth "Web" estándar.

## Notas
- `firebase.json` hace rewrite de todas las rutas a `index.html` (SPA) y cachea assets
  `.js`/`.css` con `immutable`.
- El Client ID no es un secreto (viaja en el JS del navegador por diseño de OAuth); sí lo es
  cualquier client secret, que este proyecto no usa (flujo de ID token, sin secret en el front).
