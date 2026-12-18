import { useCallback, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import * as tasksApi from '../api/tasksApi';

/**
 * Patrón: Custom Hook como "Container". Concentra estado y lógica de datos de
 * las tareas; los componentes (TaskList, TaskItem, TaskForm) son puramente de
 * presentación y reciben todo por props/retorno de este hook.
 */
export function useTasks() {
  const { idToken, logout } = useAuth();
  const [items, setItems] = useState([]);
  const [nextCursor, setNextCursor] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [initialized, setInitialized] = useState(false);

  const handleAuthError = useCallback(
    (err) => {
      if (err?.status === 401) {
        logout();
        return true;
      }
      return false;
    },
    [logout],
  );

  const loadFirstPage = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const page = await tasksApi.listTasks(idToken, { limit: 10 });
      setItems(page.items);
      setNextCursor(page.nextCursor);
      setInitialized(true);
    } catch (err) {
      if (!handleAuthError(err)) setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [idToken, handleAuthError]);

  const loadMore = useCallback(async () => {
    if (loading || !nextCursor) return;
    setLoading(true);
    try {
      const page = await tasksApi.listTasks(idToken, { limit: 10, cursor: nextCursor });
      setItems((prev) => [...prev, ...page.items]);
      setNextCursor(page.nextCursor);
    } catch (err) {
      if (!handleAuthError(err)) setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [idToken, nextCursor, loading, handleAuthError]);

  const createTask = useCallback(
    async (title, description) => {
      try {
        const created = await tasksApi.createTask(idToken, { title, description });
        setItems((prev) => [created, ...prev]);
      } catch (err) {
        if (!handleAuthError(err)) setError(err.message);
      }
    },
    [idToken, handleAuthError],
  );

  const toggleCompleted = useCallback(
    async (taskId, completed) => {
      setItems((prev) => prev.map((t) => (t.id === taskId ? { ...t, completed } : t)));
      try {
        await tasksApi.updateTask(idToken, taskId, { completed });
      } catch (err) {
        setItems((prev) => prev.map((t) => (t.id === taskId ? { ...t, completed: !completed } : t)));
        if (!handleAuthError(err)) setError(err.message);
      }
    },
    [idToken, handleAuthError],
  );

  const deleteTaskById = useCallback(
    async (taskId) => {
      const previous = items;
      setItems((prev) => prev.filter((t) => t.id !== taskId));
      try {
        await tasksApi.deleteTask(idToken, taskId);
      } catch (err) {
        setItems(previous); // revertir si falló
        if (!handleAuthError(err)) setError(err.message);
      }
    },
    [idToken, items, handleAuthError],
  );

  return {
    items,
    nextCursor,
    loading,
    error,
    initialized,
    loadFirstPage,
    loadMore,
    createTask,
    toggleCompleted,
    deleteTask: deleteTaskById,
  };
}
