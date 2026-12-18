import { createContext, useContext, useMemo, useState, useCallback } from 'react';
import { jwtDecode } from '../utils/jwtDecode';

/**
 * AuthContext: única fuente de verdad de la sesión (patrón Observer vía
 * suscripción de React Context — los componentes que usan useAuth() se
 * re-renderizan cuando cambia el estado de auth).
 */
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [idToken, setIdToken] = useState(null);
  const [user, setUser] = useState(null);

  const login = useCallback((credential) => {
    const payload = jwtDecode(credential);
    setIdToken(credential);
    setUser({
      userId: payload.sub,
      name: payload.name,
      email: payload.email,
    });
  }, []);

  const logout = useCallback(() => {
    setIdToken(null);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ idToken, user, isAuthenticated: Boolean(idToken), login, logout }),
    [idToken, user, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth debe usarse dentro de <AuthProvider>');
  return ctx;
}
