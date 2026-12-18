# Spec Frontend — Task Manager (Fase F1, Agente ANA, metodología SDD)

> Spec-Driven Development: esta especificación se escribe ANTES del código y es la referencia
> contra la que se valida la implementación (Fase F2) y las pruebas (Fase F3).

## 1. Pantallas y flujo

```
[No autenticado] --login Google--> [Autenticado]
       |                                 |
  Pantalla Login                   App Shell:
  (botón "Iniciar sesión               Header (nombre + correo + logout)
   con Google")                        TaskForm (crear)
                                        TaskList (scroll infinito)
                                          └─ TaskItem (checkbox, texto, tachado si completed, botón eliminar)
```

- Sin sesión válida: **cualquier ruta** redirige a la pantalla de Login (`AuthGuard`). No hay modo invitado.
- Al expirar el token / recibir 401 del Gateway: logout automático + vuelta a Login.

## 2. Árbol de componentes

```
App
└─ AuthProvider (Context: user, idToken, login(), logout())
   └─ AuthGuard
      ├─ (no autenticado) -> LoginScreen
      └─ (autenticado) -> AppShell
         ├─ Header            (usa useAuth())
         ├─ TaskForm           (usa useTasks().createTask)
         └─ TaskList           (usa useTasks())
             └─ TaskItem[]     (props: task, onToggle, onDelete)
```

## 3. Estado y datos
- **AuthContext** (Context API): `user {name, email, userId}`, `idToken`, `login()`, `logout()`.
  KISS: sin Redux/Zustand — el alcance no lo justifica (YAGNI).
- **useTasks (custom hook)**: encapsula `items`, `nextCursor`, `loading`, `error`,
  `loadMore()`, `createTask()`, `toggleCompleted()`, `deleteTask()`. Internamente llama a `api/tasksApi.js`.
- Capa `api/`: funciones puras que llaman al Gateway (`fetch`), inyectando
  `Authorization: Bearer <idToken>` desde el contexto; en 401 disparan `logout()`.

## 4. Contrato de API consumido (mapeo a `/oas/openapi.yaml` del repo backend)
| Función en `api/tasksApi.js` | Endpoint Gateway |
|---|---|
| `getMe()` | `GET /me` |
| `listTasks({limit, cursor})` | `GET /tasks?limit=&cursor=` |
| `createTask({title, description})` | `POST /tasks` |
| `updateTask(id, {completed})` | `PATCH /tasks/{id}` |
| `deleteTask(id)` | `DELETE /tasks/{id}` |

URL base configurable vía `VITE_API_BASE_URL` (variable de entorno, no hardcode).

## 5. Reglas de UI explícitas (derivadas de los requisitos con peso del examen)
- Tarea completada → clase Tailwind `line-through text-gray-400` en el título (peso 4).
- Cada `TaskItem` muestra: `title`, `description`, `createdDate` (`dd-mmm-yy`), `createdTime`
  (`hh:mm`) — ya vienen formateados del Gateway, el front **no reformatea** (peso 5).
- `id` nunca se pide al usuario ni se genera en el front (peso 4) — solo se muestra, opcionalmente, en modo debug.
- Scroll infinito: `IntersectionObserver` sobre un "sentinel" al final de la lista dispara
  `loadMore()` cuando `nextCursor != null` y no hay una carga en curso (peso 5).
- Estados por pantalla: `loading` inicial (skeleton simple), `error` (mensaje + botón reintentar),
  lista vacía (mensaje "No tienes tareas").
- Crear tarea: formulario simple (título requerido, descripción opcional), limpia el campo al
  enviar, inserta la tarea nueva al inicio de la lista sin recargar toda la página.
- Eliminar: confirmación simple (`window.confirm` — KISS, sin modal custom) y remoción optimista
  de la lista.

## 6. Autenticación Google SSO en React
- Librería: `@react-oauth/google` (envoltorio de Google Identity Services).
- Flujo: botón de login → `credentialResponse.credential` es el `id_token` (JWT) → se guarda en
  `AuthContext` y en `sessionStorage` (clave `taskmanager.idToken`).
- **Persistencia (actualizado tras QA, decisión del usuario):** el token se guarda en
  `sessionStorage` para sobrevivir a un F5/recarga de página. Al montar `AuthProvider`, se lee
  el token guardado y se valida su claim `exp` (si venció, se descarta silenciosamente y se pide
  login de nuevo). `sessionStorage` se limpia solo al cerrar la pestaña/navegador — es el punto
  medio elegido entre memoria pura (se perdía todo al recargar) y `localStorage` (persistiría
  indefinidamente entre sesiones del SO). Sigue siendo legible por un XSS igual que `localStorage`;
  aceptado como riesgo conocido para el alcance de este examen.
- `Client ID` configurable vía `VITE_GOOGLE_CLIENT_ID`.

## 7. Patrones de diseño (frontend)
1. **Custom Hooks como Container, componentes como Presentational**: `useTasks()`/`useAuth()`
   concentran lógica/estado; `TaskList`, `TaskItem`, `Header` son funciones puras de
   presentación que reciben props y no llaman a la API directamente.
2. **HOC / Guard**: `AuthGuard` envuelve el árbol de rutas protegidas; decide renderizar
   `LoginScreen` o el contenido real según el estado de `AuthContext` — centraliza la regla
   "no permitir usuarios no autenticados" en un solo lugar.

Ambos se comentarán en el código (`// Patrón: ...`) en Fase F2.

## 8. Stack técnico
- Vite + React 18, Tailwind CSS, Font Awesome (iconos: check, trash, logout, spinner).
- Sin Redux, sin React Router (una sola vista real tras el login — YAGNI; si se añadiera una
  segunda pantalla más adelante, se evalúa agregar router).

## 9. Fuera de alcance (explícitamente, YAGNI)
- Edición de título/descripción de una tarea ya creada (el examen solo pide crear/completar/eliminar).
- Filtros/búsqueda de tareas.
- Modo oscuro, i18n.
