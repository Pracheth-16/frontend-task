import { useState } from 'react';
import { api } from './api/client';
import AuthForm from './components/AuthForm';
import Dashboard from './pages/Dashboard';
import FlashMessage from './components/FlashMessage';
import { useAuth } from './context/AuthContext';

function extractError(error) {
  if (error.details?.length) {
    return `${error.message}: ${error.details.map((x) => x.message).join(', ')}`;
  }
  return error.message;
}

export default function App() {
  const { auth, setSession, clearSession } = useAuth();
  const [mode, setMode] = useState('login');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function submitAuth(payload) {
    setLoading(true);
    setMessage('');
    setError('');

    try {
      const res = mode === 'login' ? await api.login(payload) : await api.register(payload);
      setSession(res.data);
      setMessage(mode === 'login' ? 'Logged in successfully' : 'Registered and logged in successfully');
    } catch (err) {
      setError(extractError(err));
    } finally {
      setLoading(false);
    }
  }

  if (auth.token) {
    return (
      <main className="layout">
        <header>
          <div>
            <h1>API Test Dashboard</h1>
            <p>
              Logged in as <strong>{auth.user.email}</strong> ({auth.user.role})
            </p>
          </div>
          <button onClick={clearSession}>Logout</button>
        </header>
        <Dashboard token={auth.token} />
      </main>
    );
  }

  return (
    <main className="layout auth-layout">
      <h1>Scalable REST API UI</h1>
      <div className="toggle-row">
        <button className={mode === 'login' ? 'active' : ''} onClick={() => setMode('login')}>
          Login
        </button>
        <button className={mode === 'register' ? 'active' : ''} onClick={() => setMode('register')}>
          Register
        </button>
      </div>
      <AuthForm mode={mode} onSubmit={submitAuth} loading={loading} />
      <FlashMessage type="success" message={message} />
      <FlashMessage type="error" message={error} />
    </main>
  );
}
