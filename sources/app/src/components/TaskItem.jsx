/**
 * Presentational puro: no llama a la API directamente, recibe callbacks.
 * Aquí vive la regla de peso 4: tachado (line-through) si completed=true.
 */
export function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className="flex items-start gap-3 bg-white rounded-lg shadow-sm px-4 py-3">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={(e) => onToggle(task.id, e.target.checked)}
        className="mt-1 h-5 w-5 accent-indigo-600 cursor-pointer"
        aria-label={`Marcar "${task.title}" como completada`}
      />
      <div className="flex-1 min-w-0">
        <p className={`font-medium break-words ${task.completed ? 'line-through text-slate-400' : 'text-slate-800'}`}>
          {task.title}
        </p>
        {task.description ? (
          <p className={`text-sm break-words ${task.completed ? 'line-through text-slate-300' : 'text-slate-500'}`}>
            {task.description}
          </p>
        ) : null}
        <p className="text-xs text-slate-400 mt-1">
          {task.createdDate} · {task.createdTime}
        </p>
      </div>
      <button
        type="button"
        onClick={() => onDelete(task.id)}
        title="Eliminar tarea"
        className="text-slate-300 hover:text-red-500 transition-colors"
      >
        <i className="fa-solid fa-trash" />
      </button>
    </li>
  );
}
