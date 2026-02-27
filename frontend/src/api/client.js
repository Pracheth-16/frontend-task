const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api/v1';

async function request(path, options = {}, token = null) {
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(data.message || 'Request failed');
    error.details = data.details;
    throw error;
  }

  return data;
}

export const api = {
  register: (payload) => request('/auth/register', { method: 'POST', body: JSON.stringify(payload) }),
  login: (payload) => request('/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
  listTasks: (token) => request('/tasks', { method: 'GET' }, token),
  createTask: (payload, token) => request('/tasks', { method: 'POST', body: JSON.stringify(payload) }, token),
  updateTask: (id, payload, token) => request(`/tasks/${id}`, { method: 'PATCH', body: JSON.stringify(payload) }, token),
  deleteTask: (id, token) => request(`/tasks/${id}`, { method: 'DELETE' }, token)
};
