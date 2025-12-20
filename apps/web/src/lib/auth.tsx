import { createContext, useContext, useState, useEffect, type ReactNode, type FC } from 'react';

// =============================================================================
// TYPE DEFINITIONS
// =============================================================================

/**
 * User object from authentication provider
 */
export interface User {
  id: number;
  username: string;
  email: string;
  provider?: string;
  confirmed?: boolean;
  blocked?: boolean;
  createdAt?: string;
  updatedAt?: string;
  role?: {
    id: number;
    name: string;
    type: 'authenticated' | 'admin' | 'superadmin';
  };
}

/**
 * Response from login/register endpoints
 */
export interface AuthResponse {
  jwt: string;
  user: User;
  error?: {
    message: string;
    status: number;
  };
}

/**
 * Authentication state
 */
interface AuthState {
  token: string | null;
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<AuthResponse>;
  logout: () => void;
}

// =============================================================================
// CONTEXT
// =============================================================================

const AuthContext = createContext<AuthState | null>(null);

// =============================================================================
// PROVIDER
// =============================================================================

export const AuthProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load token from localStorage only on client
  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (storedToken) {
      setToken(storedToken);
      // TODO: Validate token and fetch user profile
      // For now, we just set the token
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<AuthResponse> => {
    const baseUrl = import.meta.env.VITE_STRAPI_URL || import.meta.env.VITE_API_URL || '';
    
    const res = await fetch(`${baseUrl}/api/auth/local`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ identifier: email, password }),
    });
    
    const data: AuthResponse = await res.json();
    
    if (res.ok && data.jwt) {
      // TODO: Migrate to httpOnly cookies for production security
      // This is a temporary solution - tokens should not be in localStorage
      localStorage.setItem('token', data.jwt);
      setToken(data.jwt);
      setUser(data.user);
    }
    
    return data;
  };

  const logout = (): void => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    // Redirect to home
    if (typeof window !== 'undefined') {
      window.location.href = '/';
    }
  };

  const value: AuthState = {
    token,
    user,
    isLoading,
    isAuthenticated: !!token && !!user,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// =============================================================================
// HOOK
// =============================================================================

export function useAuth(): AuthState {
  const context = useContext(AuthContext);
  
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  
  return context;
}

