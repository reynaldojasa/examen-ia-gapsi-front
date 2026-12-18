# Agente Dev — Fix: persistencia de sesión al recargar (pedido tras QA)

## Pedido del usuario
Tras el ciclo de QA en navegador, el usuario pidió explícitamente persistir la sesión al
recargar la página (antes era intencional perderla, ver `ia/spec-frontend.md` §6 original).

## Cambio
`src/context/AuthContext.jsx`:
- El `idToken` se guarda en `sessionStorage` (clave `taskmanager.idToken`) al hacer `login()`
  y se borra al hacer `logout()`.
- Al montar `AuthProvider`, un inicializador perezoso de `useState` (`loadStoredSession`) lee
  el token guardado, decodifica su payload y valida el claim `exp` (segundos) contra la hora
  actual:
  - Token presente y vigente → restaura `idToken` + `user` sin pedir login de nuevo.
  - Token vencido o corrupto → se borra de `sessionStorage` silenciosamente, vuelve a pedir login.
- Se eligió `sessionStorage` sobre `localStorage`: sobrevive a F5/recarga (el pedido del
  usuario) pero se limpia solo al cerrar la pestaña/navegador, en vez de persistir
  indefinidamente entre sesiones del sistema operativo. Sigue siendo legible por un XSS igual
  que `localStorage` — riesgo conocido, aceptado para el alcance del examen.
- Spec actualizada en `ia/spec-frontend.md` §6.

## Patrones de diseño (sin cambios, mismo diseño ya documentado)
Sigue siendo Context API + Custom Hook/Presentational — este cambio es interno a `AuthContext`,
no afecta el árbol de componentes ni el contrato con `useTasks`/`api/`.

## Verificación realizada (real)
- 3 tests nuevos en `src/context/AuthContext.test.jsx`: sin token → sin sesión; token vigente
  guardado (simula recarga) → restaura sesión; token vencido guardado → NO restaura y limpia
  `sessionStorage`. `npm run test` → **11/11 passed** (8 anteriores + 3 nuevos, sin regresiones).
- `npm run build` → compiló sin errores.
- **Prueba end-to-end real en Chrome** (mismo método de QA: perfil separado con remote-debugging,
  login real de Google, inspección vía CDP): tras iniciar sesión y crear tareas, se forzó un
  `Page.reload()` real del navegador — la app **siguió mostrando el header con el usuario
  autenticado y la lista de tareas**, sin volver a la pantalla de Login.

## Pendiente
- Nada abierto de este pedido. Si se detecta en una prueba posterior que el logout automático
  por 401 (`useTasks.handleAuthError`) no limpia `sessionStorage`: ya lo hace, porque llama a
  `logout()` del contexto, que sí borra la clave — confirmar si surge un caso real.
