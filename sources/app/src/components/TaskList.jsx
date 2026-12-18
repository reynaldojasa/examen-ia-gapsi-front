import { useEffect, useRef } from 'react';
import { TaskItem } from './TaskItem';

/**
 * Presentational: lista con scroll infinito. Usa IntersectionObserver sobre un
 * "sentinel" al final para disparar onLoadMore (peso 5 del examen).
 */
export function TaskList({ items, loading, error, hasMore, onLoadMore, onToggle, onDelete }) {
  const sentinelRef = useRef(null);

  useEffect(() => {
    const node = sentinelRef.current;
    if (!node || !hasMore) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) onLoadMore();
      },
      { rootMargin: '150px' },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [hasMore, onLoadMore]);

  if (error) {
    return (
      <div className="bg-red-50 text-red-600 rounded-lg p-4 text-center">
        {error}
      </div>
    );
  }

  if (!loading && items.length === 0) {
    return (
      <div className="text-center text-slate-400 py-16">
        <i className="fa-regular fa-clipboard text-4xl mb-3" />
        <p>No tienes tareas todavía. ¡Crea la primera!</p>
      </div>
    );
  }

  return (
    <div>
      <ul className="flex flex-col gap-2">
        {items.map((task) => (
          <TaskItem key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} />
        ))}
      </ul>
      {loading && (
        <p className="text-center text-slate-400 py-4">
          <i className="fa-solid fa-spinner fa-spin mr-2" />
          Cargando...
        </p>
      )}
      <div ref={sentinelRef} />
    </div>
  );
}
