import { useAuth } from '../context/AuthContext';

/** Presentational: muestra nombre/correo del usuario autenticado (peso 4 del examen). */
export function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="flex items-center justify-between gap-2 bg-white shadow px-4 sm:px-6 py-4 rounded-lg mb-6">
      <div className="flex items-center gap-2 shrink-0">
        <i className="fa-solid fa-list-check text-indigo-600 text-xl" />
        <h1 className="text-lg font-semibold hidden sm:block">Task Manager</h1>
      </div>
      <div className="flex items-center gap-3 min-w-0">
        <div className="text-right min-w-0">
          <p className="font-medium leading-tight truncate max-w-[140px] sm:max-w-none">{user?.name}</p>
          <p className="text-sm text-slate-500 leading-tight truncate max-w-[140px] sm:max-w-none">{user?.email}</p>
        </div>
        <button
          type="button"
          onClick={logout}
          title="Cerrar sesión"
          className="text-slate-400 hover:text-red-500 transition-colors shrink-0"
        >
          <i className="fa-solid fa-right-from-bracket text-lg" />
        </button>
      </div>
    </header>
  );
}
