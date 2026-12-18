import { createContext, useContext, useMemo, useState, useCallback } from 'react';
import { jwtDecode } from '../utils/jwtDecode';

/**
 * AuthContext: única fuente de verdad de la sesión (patrón Observer vía
 * suscripción de React Context — los componentes que usan useAuth() se
 * re-renderizan cuando cambia el estado de auth).
 *
 * Persistencia (pedido del usuario tras QA): el idToken se guarda en
 * sessionStorage para sobrevivir a un F5/recarga. Se eligió sessionStorage
 * sobre localStorage como punto medio: sigue siendo legible por XSS igual
 * que localStorage, pero se borra solo al cerrar la pestaña/navegador, en
 * vez de persistir indefinidamente entre sesiones distintas del SO.
 */
const AuthContext = createContext(null);
const STORAGE_KEY = 'taskmanager.idToken';

function userFromPayload(payload) {
  return { userId: payload.sub, name: payload.name, email: payload.email };
}

/** Lee el token guardado, validando que no haya expirado (claim `exp`, en segundos). */
function loadStoredSession() {
  const token = sessionStorage.getItem(STORAGE_KEY);
  if (!token) return null;
  try {
    const payload = jwtDecode(token);
    const nowSeconds = Date.now() / 1000;
    if (!payload.exp || payload.exp <= nowSeconds) {
      sessionStorage.removeItem(STORAGE_KEY); // token vencido: no reutilizar
      return null;
    }
    return { idToken: token, user: userFromPayload(payload) };
  } catch {
    sessionStorage.removeItem(STORAGE_KEY); // token corrupto/ilegible
    return null;
  }
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(loadStoredSession); // inicializador perezoso

  const login = useCallback((credential) => {
    const payload = jwtDecode(credential);
    sessionStorage.setItem(STORAGE_KEY, credential);
    setSession({ idToken: credential, user: userFromPayload(payload) });
  }, []);

  const logout = useCallback(() => {
    sessionStorage.removeItem(STORAGE_KEY);
    setSession(null);
  }, []);

  const value = useMemo(
    () => ({
      idToken: session?.idToken ?? null,
      user: session?.user ?? null,
      isAuthenticated: Boolean(session?.idToken),
      login,
      logout,
    }),
    [session, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth debe usarse dentro de <AuthProvider>');
  return ctx;
}
