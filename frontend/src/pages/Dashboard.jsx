import { useEffect, useState } from 'react';
import { api } from '../api/client';
import FlashMessage from '../components/FlashMessage';

const INITIAL_FORM = { title: '', description: '', status: 'todo' };

export default function Dashboard({ token }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [form, setForm] = useState(INITIAL_FORM);

  async function loadTasks() {
    setLoading(true);
    setError('');
    try {
      const res = await api.listTasks(token);
      setTasks(res.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  async function createTask(event) {
    event.preventDefault();
    setMessage('');
    setError('');

    try {
      await api.createTask(form, token);
      setForm(INITIAL_FORM);
      setMessage('Task created successfully');
      await loadTasks();
    } catch (err) {
      setError(err.message);
    }
  }

  async function updateStatus(task) {
    setMessage('');
    setError('');

    const next = task.status === 'todo' ? 'in_progress' : task.status === 'in_progress' ? 'done' : 'todo';

    try {
      await api.updateTask(task.id, { status: next }, token);
      setMessage('Task status updated');
      await loadTasks();
    } catch (err) {
      setError(err.message);
    }
  }

  async function removeTask(taskId) {
    setMessage('');
    setError('');

    try {
      await api.deleteTask(taskId, token);
      setMessage('Task deleted');
      await loadTasks();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="dashboard">
      <div className="panel">
        <h2>Create Task</h2>
        <form onSubmit={createTask} className="task-form">
          <label>
            Title
            <input
              value={form.title}
              onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
              required
            />
          </label>
          <label>
            Description
            <textarea
              value={form.description}
              onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
            />
          </label>
          <label>
            Status
            <select
              value={form.status}
              onChange={(e) => setForm((prev) => ({ ...prev, status: e.target.value }))}
            >
              <option value="todo">Todo</option>
              <option value="in_progress">In Progress</option>
              <option value="done">Done</option>
            </select>
          </label>
          <button type="submit">Create</button>
        </form>
      </div>

      <div className="panel">
        <h2>Tasks</h2>
        {loading ? <p>Loading...</p> : null}
        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id}>
              <div>
                <strong>{task.title}</strong>
                <p>{task.description || 'No description'}</p>
                <small>Status: {task.status}</small>
              </div>
              <div className="task-actions">
                <button onClick={() => updateStatus(task)}>Advance Status</button>
                <button className="danger" onClick={() => removeTask(task.id)}>
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <FlashMessage type="success" message={message} />
      <FlashMessage type="error" message={error} />
    </div>
  );
}
