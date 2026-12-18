# Agente Dev — Fase F2 (Implementación Frontend)

## Alcance
Implementación del frontend según `ia/spec-frontend.md` (Fase F1, ANA), en `sources/app/`
(scaffold Vite + React 19 + Tailwind 3 + Font Awesome).

## Estructura
```
sources/app/
├── package.json  (@react-oauth/google, @fortawesome/fontawesome-free, tailwindcss)
├── tailwind.config.js, postcss.config.js
├── .env.example  (VITE_GOOGLE_CLIENT_ID, VITE_API_BASE_URL)
└── src/
    ├── main.jsx          (GoogleOAuthProvider + Font Awesome CSS)
    ├── App.jsx            (AppShell: compone Header+TaskForm+TaskList)
    ├── context/AuthContext.jsx   (sesión en memoria: idToken, user, login, logout)
    ├── utils/jwtDecode.js        (decodifica el id_token para leer name/email/sub)
    ├── hooks/useTasks.js         (Custom Hook "Container": estado+lógica de tareas)
    ├── api/tasksApi.js           (capa fetch hacia el Gateway)
    └── components/
        ├── AuthGuard.jsx  (HOC/Guard: bloquea todo si no hay sesión)
        ├── Header.jsx     (nombre + correo + logout)
        ├── TaskForm.jsx   (crear tarea)
        ├── TaskItem.jsx   (checkbox, tachado si completed, eliminar)
        └── TaskList.jsx   (scroll infinito con IntersectionObserver)
```
Todos los archivos entre 16 y 109 líneas — muy por debajo del límite de 400.

## Patrones de diseño aplicados
- **Custom Hook (Container) + Presentational**: `useTasks()` concentra todo el estado/lógica
  de datos; `TaskList`/`TaskItem`/`TaskForm`/`Header` son componentes puros que reciben props
  y callbacks, sin llamar a la API directamente.
- **HOC/Guard**: `AuthGuard` envuelve `AppShell` y decide renderizar `LoginScreen` o el
  contenido real según `useAuth().isAuthenticated` — cumple "no permitir usuarios no autenticados"
  en un único punto.
- (Bonus, ya presente de forma natural): **Observer** vía React Context — todo componente que
  usa `useAuth()` se re-renderiza automáticamente cuando cambia la sesión (login/logout/401).

## Reglas de UI implementadas
- Tachado de tareas completadas: `line-through text-slate-400` (Tailwind) en `TaskItem`.
- Fecha/hora se muestran tal cual llegan del Gateway (`task.createdDate`, `task.createdTime`),
  sin reformatear en el front.
- Scroll infinito: `IntersectionObserver` sobre un div "sentinel" al final de la lista,
  dispara `loadMore()` solo si hay `nextCursor` y no hay carga en curso.
- Update optimista (togglear completada / eliminar) con rollback si la API falla.
- Logout automático ante 401 del Gateway (`handleAuthError` en `useTasks`).
- Estados de carga/error/vacío cubiertos en `TaskList`.

## Verificación realizada (real)
- `npm install` (108→ paquetes incl. Tailwind, Font Awesome, @react-oauth/google).
- `npm run build` → **compiló sin errores** (`dist/` generado, ~229 kB JS gzip 72 kB).
- `npm run dev` levantado y **capturado con screenshot real**: la pantalla de Login renderiza
  correctamente (tarjeta centrada, icono Font Awesome, botón "Acceder con Google" real de
  Google Identity Services, estilos Tailwind aplicados). `AuthGuard` bloquea el contenido
  protegido tal como se exige.
- **No verificado aún**: el flujo de login real (requiere un `VITE_GOOGLE_CLIENT_ID` real,
  pendiente junto con el despliegue) ni la integración end-to-end contra el Gateway/Service
  desplegados (Fase 6/F4, también diferida).

## Pendiente
- Fase F3 (QA): pruebas manuales guiadas + tests de componentes si da tiempo.
- Fase F4/Fase 6: credenciales OAuth reales, despliegue en Firebase Hosting + Cloud Run.
