import { useAuth } from '../context/AuthContext';

/** Presentational: muestra nombre/correo del usuario autenticado (peso 4 del examen). */
export function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="flex items-center justify-between bg-white shadow px-6 py-4 rounded-lg mb-6">
      <div className="flex items-center gap-3">
        <i className="fa-solid fa-list-check text-indigo-600 text-xl" />
        <h1 className="text-lg font-semibold">Task Manager</h1>
      </div>
      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="font-medium leading-tight">{user?.name}</p>
          <p className="text-sm text-slate-500 leading-tight">{user?.email}</p>
        </div>
        <button
          type="button"
          onClick={logout}
          title="Cerrar sesión"
          className="text-slate-400 hover:text-red-500 transition-colors"
        >
          <i className="fa-solid fa-right-from-bracket text-lg" />
        </button>
      </div>
    </header>
  );
}
