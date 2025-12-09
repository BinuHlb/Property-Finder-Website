import React, { createContext, useContext, useState, ReactNode } from 'react';

interface AuthState {
  isAuthenticated: boolean;
  userType: 'manager' | 'tenant' | null;
  userId: string | null;
}

interface AuthContextType extends AuthState {
  isHydrated: boolean;
  login: (userType: 'manager' | 'tenant', userId: string) => void;
  logout: () => void;
}

const STORAGE_KEY = 'pf-auth-state';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const getInitialState = (): AuthState => {
    if (typeof window === 'undefined') {
      return { isAuthenticated: false, userType: null, userId: null };
    }
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as AuthState;
        return parsed;
      }
    } catch (err) {
      console.warn('Failed to read auth state from storage', err);
    }
    return { isAuthenticated: false, userType: null, userId: null };
  };

  const [authState, setAuthState] = useState<AuthState>(getInitialState);
  const [isHydrated, setIsHydrated] = useState(false);

  // Hydrate from storage on mount (in case SSR or stale data)
  React.useEffect(() => {
    const stored = getInitialState();
    setAuthState(stored);
    setIsHydrated(true);
  }, []);

  // Persist to storage whenever authState changes
  React.useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(authState));
    } catch (err) {
      console.warn('Failed to persist auth state to storage', err);
    }
  }, [authState, isHydrated]);

  const login = (userType: 'manager' | 'tenant', userId: string) => {
    setAuthState({
      isAuthenticated: true,
      userType,
      userId,
    });
  };

  const logout = () => {
    setAuthState({
      isAuthenticated: false,
      userType: null,
      userId: null,
    });
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (err) {
      console.warn('Failed to clear auth state from storage', err);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        ...authState,
        isHydrated,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

