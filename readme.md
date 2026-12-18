# Task Manager Front — examen-ia-gapsi-front

Frontend (React) del examen práctico GAPSI (Task Manager / To-Do List). Consume la API del
repo `examen-ia-gapsi-api`.

## Estructura del repositorio
```
.
├── sources/app/        # Aplicación React (Vite + Tailwind + Font Awesome)
├── ia/                  # Spec SDD + evidencia de los agentes ANA/Dev/QA
└── readme.md            # Este archivo
```

## Requisitos previos
- Node.js ≥ 20
- El backend (`examen-ia-gapsi-api`) corriendo en local o desplegado
- Un Client ID de OAuth 2.0 de Google (mismo proyecto GCP que el backend)

## Cómo correr en local
```bash
cd sources/app
cp .env.example .env
# Editar .env:
#   VITE_GOOGLE_CLIENT_ID=<tu client id real>
#   VITE_API_BASE_URL=http://localhost:3000   (o la URL del Gateway desplegado)
npm install
npm run dev
# http://localhost:5173
```

## Scripts disponibles
| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo (Vite) |
| `npm run build` | Build de producción en `dist/` |
| `npm run preview` | Sirve el build de producción localmente |
| `npm run test` | Tests de componentes (Vitest + React Testing Library) |
| `npm run lint` | Lint (oxlint) |

## Variables de entorno
| Variable | Descripción |
|---|---|
| `VITE_GOOGLE_CLIENT_ID` | Client ID de OAuth 2.0 de Google (SSO) |
| `VITE_API_BASE_URL` | URL base del Gateway (API pública del backend) |

## Arquitectura de componentes
Ver la especificación completa (SDD) en `ia/spec-frontend.md`. Resumen:
```
App
└─ AuthProvider (Context: user, idToken, login, logout)
   └─ AuthGuard            (bloquea todo si no hay sesión)
      └─ AppShell
         ├─ Header          (nombre + correo)
         ├─ TaskForm        (crear tarea)
         └─ TaskList        (scroll infinito)
             └─ TaskItem[]  (tachado si completada, eliminar)
```

## Patrones de diseño aplicados
- **Custom Hook (Container) + Presentational**: `useTasks()` concentra estado/lógica;
  `TaskList`/`TaskItem`/`Header`/`TaskForm` son componentes puros de presentación.
- **HOC/Guard**: `AuthGuard` centraliza la regla "no permitir usuarios no autenticados".

## Metodología de desarrollo
Desarrollado siguiendo **SDD (Spec-Driven Development)**: la especificación funcional
(`ia/spec-frontend.md`) se redactó antes del código y es la referencia usada para implementar
y validar cada componente. Evidencia de los agentes ANA/Dev/QA por fase en `/ia/*.md`.

## Pruebas
`npm run test` → Vitest + React Testing Library, **11/11 passed**
(`TaskItem` tachado/formatos, `TaskList` estados vacío/error, `AuthGuard` bloqueo sin sesión,
`AuthContext` persistencia de sesión). Guía de pruebas manuales end-to-end en `ia/qa-fase3.md`;
el ciclo de QA real en navegador (login genuino) está documentado en el repo del backend
(`ia/qa-bugs-para-dev.md`).

## Despliegue
Desplegado en **Firebase Hosting**: https://examen-ia-gapsi-518117.web.app — apunta al Gateway de
producción en Cloud Run. Pasos, y los dos ajustes manuales posteriores (CORS del Gateway y
orígenes autorizados del Client ID de Google), en `deploy/README.md`.

## Licencia / uso
Proyecto desarrollado exclusivamente para el examen práctico de GAPSI.
