import { useState } from 'react';

/** Presentational: formulario de creación de tarea (título requerido). */
export function TaskForm({ onCreate }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || submitting) return;
    setSubmitting(true);
    await onCreate(title.trim(), description.trim());
    setTitle('');
    setDescription('');
    setSubmitting(false);
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white shadow rounded-lg p-4 mb-6 flex gap-3 flex-col sm:flex-row">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Título de la tarea..."
        maxLength={200}
        required
        className="flex-1 border border-slate-200 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
      />
      <input
        type="text"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Descripción (opcional)"
        maxLength={2000}
        className="flex-1 border border-slate-200 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
      />
      <button
        type="submit"
        disabled={submitting || !title.trim()}
        className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-md px-4 py-2 flex items-center justify-center gap-2 transition-colors"
      >
        <i className="fa-solid fa-plus" />
        Agregar
      </button>
    </form>
  );
}
