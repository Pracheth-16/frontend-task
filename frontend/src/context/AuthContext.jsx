import { createContext, useContext, useMemo, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => {
    const raw = localStorage.getItem('auth');
    return raw ? JSON.parse(raw) : { token: null, user: null };
  });

  const value = useMemo(
    () => ({
      auth,
      setSession: (session) => {
        localStorage.setItem('auth', JSON.stringify(session));
        setAuth(session);
      },
      clearSession: () => {
        localStorage.removeItem('auth');
        setAuth({ token: null, user: null });
      }
    }),
    [auth]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}
