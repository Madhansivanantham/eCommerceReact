import { createContext, useContext, useMemo, useReducer } from 'react';

const AUTH_STORAGE_KEY = 'mockAuthUser';
const AuthContext = createContext(null);

function getInitialAuthState() {
  try {
    const storedUser = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!storedUser) return { isAuthenticated: false, user: null };

    const parsedUser = JSON.parse(storedUser);
    if (!parsedUser?.name) return { isAuthenticated: false, user: null };

    return { isAuthenticated: true, user: parsedUser };
  } catch (error) {
    console.error('Failed to read auth user from localStorage:', error);
    return { isAuthenticated: false, user: null };
  }
}

function authReducer(state, action) {
  switch (action.type) {
    case 'LOGIN':

      return {
        isAuthenticated: true,
        user: action.payload.user,
      };
    case 'LOGOUT':
      return {
        isAuthenticated: false,
        user: null,
      };
    default:
      return state;
  }
}

export function AuthProvider({ children }) {
  const [authState, dispatchAuth] = useReducer(authReducer, undefined, getInitialAuthState);

  const login = (name = 'Demo User') => {
    const user = {
      id: 'demo-user-1',
      name,
      email: `${name.toLowerCase().replace(/\s+/g, '.')}@mockmail.dev`,
    };

    try {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    } catch (error) {
      console.error('Failed to save auth user to localStorage:', error);
    }

    dispatchAuth({ type: 'LOGIN', payload: { user } });
  };

  const logout = () => {
    try {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch (error) {
      console.error('Failed to clear auth user from localStorage:', error);
    }

    dispatchAuth({ type: 'LOGOUT' });
  };

  const value = useMemo(
    () => ({
      ...authState,
      login,
      logout,
    }),
    [authState]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
