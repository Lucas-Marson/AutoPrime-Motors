import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  store_id: string;
  store_name: string;
  role: 'admin' | 'seller';
}

interface AuthContextValue {
  user: AdminUser | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const STORAGE_KEY = 'admin_session';

// Mock credentials — will be replaced by Supabase Auth in Phase 4
const MOCK_USERS: (AdminUser & { password: string })[] = [
  {
    id: 'user-001',
    email: 'admin@autoprime.com',
    password: 'admin123',
    name: 'Carlos Mendes',
    store_id: 'store-001',
    store_name: 'AutoPrime Motors',
    role: 'admin',
  },
  {
    id: 'user-002',
    email: 'vendedor@autoprime.com',
    password: 'vendedor123',
    name: 'Ana Lima',
    store_id: 'store-001',
    store_name: 'AutoPrime Motors',
    role: 'seller',
  },
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setUser(JSON.parse(stored));
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = async (email: string, password: string) => {
    await new Promise((r) => setTimeout(r, 800)); // simulate network
    const found = MOCK_USERS.find(
      (u) => u.email === email && u.password === password
    );
    if (!found) {
      throw new Error('E-mail ou senha incorretos.');
    }
    const { password: _pw, ...sessionUser } = found;
    setUser(sessionUser);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sessionUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
