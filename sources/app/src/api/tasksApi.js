/**
 * Capa de acceso al Gateway. Funciones puras: reciben el idToken explícitamente
 * (sin acoplarse a React/Context) para poder testearlas de forma aislada.
 */
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

class ApiError extends Error {
  constructor(status, body) {
    super(body?.message || 'Error de API');
    this.status = status;
    this.code = body?.code || 'UNKNOWN_ERROR';
  }
}

async function request(path, { method = 'GET', idToken, body } = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers: {
      ...(idToken ? { Authorization: `Bearer ${idToken}` } : {}),
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (response.status === 204) return null;

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new ApiError(response.status, data);
  }
  return data;
}

export function getMe(idToken) {
  return request('/me', { idToken });
}

export function listTasks(idToken, { limit = 10, cursor } = {}) {
  const params = new URLSearchParams({ limit: String(limit) });
  if (cursor) params.set('cursor', cursor);
  return request(`/tasks?${params.toString()}`, { idToken });
}

export function createTask(idToken, { title, description }) {
  return request('/tasks', { method: 'POST', idToken, body: { title, description } });
}

export function updateTask(idToken, taskId, changes) {
  return request(`/tasks/${taskId}`, { method: 'PATCH', idToken, body: changes });
}

export function deleteTask(idToken, taskId) {
  return request(`/tasks/${taskId}`, { method: 'DELETE', idToken });
}

export { ApiError };
