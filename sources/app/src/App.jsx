import { useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AuthGuard } from './components/AuthGuard';
import { Header } from './components/Header';
import { TaskForm } from './components/TaskForm';
import { TaskList } from './components/TaskList';
import { useTasks } from './hooks/useTasks';

function AppShell() {
  useAuth(); // asegura que el componente se re-renderiza si cambia la sesión
  const tasks = useTasks();

  useEffect(() => {
    tasks.loadFirstPage();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleDelete(taskId) {
    if (window.confirm('¿Eliminar esta tarea?')) {
      tasks.deleteTask(taskId);
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <Header />
      <TaskForm onCreate={tasks.createTask} />
      <TaskList
        items={tasks.items}
        loading={tasks.loading}
        error={tasks.error}
        hasMore={Boolean(tasks.nextCursor)}
        onLoadMore={tasks.loadMore}
        onToggle={tasks.toggleCompleted}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AuthGuard>
        <AppShell />
      </AuthGuard>
    </AuthProvider>
  );
}
