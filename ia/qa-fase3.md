# Agente QA — Fase F3 (Pruebas Frontend)

## Tests automatizados de componentes (Vitest + React Testing Library)
`sources/app/src/components/*.test.jsx` — ejecución real: `npm run test` (`vitest run`)
→ **8/8 passed, 0 fail** (3 archivos: `TaskItem`, `TaskList`, `AuthGuard`).

Bug real encontrado y corregido durante esta fase: el test de `AuthGuard` fallaba con
"Google OAuth components must be used within GoogleOAuthProvider" porque `GoogleLogin`
requiere el provider en el árbol — se corrigió envolviendo el test con `<GoogleOAuthProvider>`.

Cobertura:
- `TaskItem`: tachado presente solo cuando `completed=true` (peso 4); checkbox refleja el
  estado; fecha/hora se muestran tal cual llegan (sin reformateo en el front).
- `TaskList`: estado vacío, estado de error, render de un item.
- `AuthGuard`: sin sesión, el contenido protegido NUNCA se renderiza (verificación directa
  del requisito "no permitir usuarios no autenticados").

## Guía de pruebas manuales (a ejecutar cuando haya credenciales OAuth reales y backend desplegado)
1. Abrir la app sin sesión → debe mostrarse solo la pantalla de Login, sin poder ver tareas.
2. Iniciar sesión con Google → Header debe mostrar nombre y correo reales de la cuenta.
3. Crear una tarea con título y descripción → aparece al inicio de la lista, sin recargar la página.
4. Intentar crear una tarea sin título → el botón "Agregar" permanece deshabilitado.
5. Marcar una tarea como completada → aparece tachada (`line-through`) de inmediato (optimista).
6. Desmarcarla → el tachado desaparece.
7. Eliminar una tarea → pide confirmación (`window.confirm`); al confirmar desaparece de la lista.
8. Con ≥25 tareas sembradas (`seed.js`, Fase 2), hacer scroll hasta el fondo → deben cargarse
   más páginas automáticamente sin botón "cargar más".
9. Forzar un token expirado/inválido (editar manualmente el idToken en devtools) y hacer una
   acción → la app debe hacer logout automático y volver a la pantalla de Login.
10. Recargar la página estando logueado → por diseño (sesión en memoria, no persistida) debe
    pedir login de nuevo; verificar que esto es el comportamiento esperado documentado en la spec.

**Estado:** No ejecutada aún — requiere `VITE_GOOGLE_CLIENT_ID` real y el Gateway/Service
corriendo (diferido junto con el despliegue, Fase 6/F4, por decisión del usuario).

## Checklist final de requisitos del examen (backend + frontend)
| Requisito (peso) | Backend | Frontend | Estado global |
|---|---|---|---|
| Login Google SSO (4) | ✅ verificación de token | ✅ `AuthGuard`+`GoogleLogin` | Falta solo credenciales reales (diferido) |
| Header nombre+correo (4) | ✅ `GET /me` | ✅ `Header.jsx` | Completo en código |
| Scroll infinito con paginador backend (5) | ✅ cursor | ✅ `IntersectionObserver` | Completo en código |
| CRUD de tareas (5) | ✅ | ✅ | Completo en código, probado con tests |
| Tachado de completadas (4) | expone `completed` | ✅ `line-through` | ✅ probado con test |
| id/título/descripción/fecha/hora (5) | ✅ formatos exactos | ✅ los muestra tal cual | Completo |
| id definido por el sistema (4) | ✅ `autoId` Firestore | front nunca lo genera | ✅ |
| 2 patrones por capa (4) | ✅ Repository+Strategy / Middleware+Adapter | ✅ CustomHook+Presentational / HOC | ✅ (6 patrones documentados en total, pedían 2x2) |
| Tailwind + Font Awesome (3) | n/a | ✅ | ✅ |
| Scripts ≤400 líneas | ✅ verificado | ✅ verificado | ✅ |
| OpenAPI con VibeCoding (5) | ✅ `/oas/openapi.yaml` validado | — | ✅ |
| BMad backend con ≥2 agentes IA (5) | ✅ ANA+Dev+QA, logs en `/ia` | — | ✅ |
| Front 100% IA con SDD (5) | — | ✅ spec previa + implementación | ✅ |
| Despliegue GCP (4+4) | ⏸️ diferido | ⏸️ diferido | Pendiente (decisión del usuario) |
| Scripts de BD (4) | ✅ `scripts-db/` | n/a | ✅ |
| GraphQL/tests unitarios deseable (2) | tests ✅, GraphQL ❌ | tests ✅ | Parcial (GraphQL omitido, bajo peso) |

## Pendiente real antes de entregar
- Despliegue (Fase 6 backend / F4 frontend) — diferido por decisión explícita del usuario.
- Credenciales OAuth reales (bloquea las pruebas manuales 2-9 de esta misma fase).
- Grabación de pantalla de todo el proceso (`/video`) — responsabilidad del Humano durante el
  examen real.
- Empaquetado final y envío del entregable.
