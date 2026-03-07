import { createContext, useContext, useState, useEffect } from 'react';
import { getCurrentUser, onAuthStateChange, signIn, signUp, signOut } from '../services/farmDataService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    getCurrentUser().then((u) => {
      setUser(u);
      setLoading(false);
    });

    // Listen for auth changes
    const { data } = onAuthStateChange((u) => {
      setUser(u);
    });

    return () => data?.subscription?.unsubscribe();
  }, []);

  const login = async (email, password) => {
    const { user: u, error } = await signIn(email, password);
    if (u) setUser(u);
    return { user: u, error };
  };

  const register = async (email, password, metadata) => {
    const { user: u, error } = await signUp(email, password, metadata);
    if (u) setUser(u);
    return { user: u, error };
  };

  const logout = async () => {
    await signOut();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
