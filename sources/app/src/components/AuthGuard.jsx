import { GoogleLogin } from '@react-oauth/google';
import { useAuth } from '../context/AuthContext';

/**
 * Patrón: HOC / Guard.
 * Único lugar que decide si se muestra el contenido protegido o la pantalla
 * de login — cumple el requisito "no permitir usuarios no autenticados".
 */
export function AuthGuard({ children }) {
  const { isAuthenticated, login } = useAuth();

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <div className="bg-white shadow-lg rounded-xl p-10 text-center max-w-sm w-full">
          <i className="fa-solid fa-list-check text-4xl text-indigo-600 mb-4" />
          <h1 className="text-2xl font-semibold mb-2">Task Manager</h1>
          <p className="text-slate-500 mb-6">Inicia sesión con tu cuenta de Google para continuar.</p>
          <div className="flex justify-center">
            <GoogleLogin
              onSuccess={(credentialResponse) => login(credentialResponse.credential)}
              onError={() => console.error('Falló el login de Google')}
            />
          </div>
        </div>
      </div>
    );
  }

  return children;
}
