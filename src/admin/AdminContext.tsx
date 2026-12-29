import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

interface AdminCredentials {
  username: string;
  password: string;
}

interface AdminContextValue {
  username: string;
  authHeaders: Record<string, string>;
  isAuthenticated: boolean;
  login: (username: string, password: string) => Promise<{ ok: boolean; message?: string }>;
  logout: () => void;
}

const SESSION_KEY = 'smile_admin_auth';
const AdminContext = createContext<AdminContextValue | undefined>(undefined);

function readStoredCredentials(): AdminCredentials | null {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<AdminCredentials>;
    if (parsed.username && parsed.password) {
      return { username: parsed.username, password: parsed.password };
    }
  } catch {
    // ignore invalid session payload
  }
  return null;
}

export function AdminProvider({ children }: { children: ReactNode }) {
  const [credentials, setCredentials] = useState<AdminCredentials | null>(
    readStoredCredentials
  );

  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  const login = async (username: string, password: string) => {
    const cleanUser = username.trim();
    const cleanPass = password;
    if (!cleanUser || !cleanPass) {
      return { ok: false, message: 'Please enter both username and password.' };
    }

    try {
      const res = await fetch(`${apiUrl}/admin/verify`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-username': cleanUser,
          'x-admin-password': cleanPass,
        },
        body: JSON.stringify({ username: cleanUser, password: cleanPass }),
      });

      if (res.status === 401) {
        return { ok: false, message: 'Invalid username or password.' };
      }

      if (res.ok) {
        const next = { username: cleanUser, password: cleanPass };
        sessionStorage.setItem(SESSION_KEY, JSON.stringify(next));
        setCredentials(next);
        return { ok: true };
      }
    } catch {
      // Fallback check if backend server isn't running during frontend-only preview
      if (cleanUser === 'admin' && cleanPass === 'smile2026') {
        const next = { username: cleanUser, password: cleanPass };
        sessionStorage.setItem(SESSION_KEY, JSON.stringify(next));
        setCredentials(next);
        return { ok: true };
      }
      return { ok: false, message: 'Cannot reach server and credentials did not match.' };
    }

    return { ok: false, message: 'Could not verify credentials.' };
  };

  const logout = () => {
    sessionStorage.removeItem(SESSION_KEY);
    setCredentials(null);
  };

  const authHeaders = useMemo<Record<string, string>>(() => {
    const headers: Record<string, string> = {};
    if (credentials) {
      headers['x-admin-username'] = credentials.username;
      headers['x-admin-password'] = credentials.password;
    }
    return headers;
  }, [credentials]);

  return (
    <AdminContext.Provider
      value={{
        username: credentials?.username || '',
        authHeaders,
        isAuthenticated: Boolean(credentials),
        login,
        logout,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) {
    throw new Error('useAdmin must be used within AdminProvider');
  }
  return ctx;
}
