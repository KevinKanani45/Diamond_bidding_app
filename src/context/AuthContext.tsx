import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { AuthState, User, LoginCredentials } from '../types';
import { TokenStorage } from '../services/TokenStorage';
import { isTokenExpired, extractUserFromToken } from '../utils/jwt';
import { authService } from '../services/auth/authService';

// Authentication action types
export enum AuthActionType {
  LOGIN_START = 'LOGIN_START',
  LOGIN_SUCCESS = 'LOGIN_SUCCESS',
  LOGIN_FAILURE = 'LOGIN_FAILURE',
  LOGOUT = 'LOGOUT',
  RESTORE_TOKEN = 'RESTORE_TOKEN',
  SET_LOADING = 'SET_LOADING',
}

// Authentication actions
export interface AuthAction {
  type: AuthActionType;
  payload?: any;
}

// Initial authentication state
const initialAuthState: AuthState = {
  isAuthenticated: false,
  user: null,
  token: null,
  loading: true,
};

// Authentication reducer
function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case AuthActionType.LOGIN_START:
      return {
        ...state,
        loading: true,
      };

    case AuthActionType.LOGIN_SUCCESS:
      return {
        ...state,
        isAuthenticated: true,
        user: action.payload.user,
        token: action.payload.token,
        loading: false,
      };

    case AuthActionType.LOGIN_FAILURE:
      return {
        ...state,
        isAuthenticated: false,
        user: null,
        token: null,
        loading: false,
      };

    case AuthActionType.LOGOUT:
      return {
        ...state,
        isAuthenticated: false,
        user: null,
        token: null,
        loading: false,
      };

    case AuthActionType.RESTORE_TOKEN:
      return {
        ...state,
        isAuthenticated: !!action.payload.token,
        user: action.payload.user,
        token: action.payload.token,
        loading: false,
      };

    case AuthActionType.SET_LOADING:
      return {
        ...state,
        loading: action.payload,
      };

    default:
      return state;
  }
}

// Authentication context interface
interface AuthContextType {
  state: AuthState;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
  restoreToken: () => Promise<void>;
}

// Create authentication context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Authentication provider props
interface AuthProviderProps {
  children: ReactNode;
}

// Authentication provider component
export function AuthProvider({ children }: AuthProviderProps) {
  const [state, dispatch] = useReducer(authReducer, initialAuthState);

  // Login function
  const login = async (credentials: LoginCredentials): Promise<void> => {
    dispatch({ type: AuthActionType.LOGIN_START });
    
    try {
      const response = await authService.login(credentials);
      // Assuming response.token is the JWT
      // If response includes user, use it. If not, fetch it or extract from token.
      
      // For this implementation, let's assume we decode user from token or fetch it
      // If authService.login returns user:
      let user = null; 
      // user = response.user; // If your API returns it

      // Or fetch manually:
       try {
           user = await authService.getCurrentUser();
       } catch (e) {
           // If fetching user fails but we have token, maybe extract from token?
           if (response.data.token) user = extractUserFromToken(response.data.token);
       }

      // Store token and user data securely
      if (user) {
          await TokenStorage.storeAuthData(response.data.token, user);
      } else {
          // If user is null, we can't store it, but we should at least store the token 
          // However, storeAuthData expects User. Let's just store token manually if user is missing
          await TokenStorage.storeToken(response.data.token);
      }

      dispatch({ 
          type: AuthActionType.LOGIN_SUCCESS, 
          payload: { token: response.data.token, user } 
      });
    } catch (error) {
      dispatch({ type: AuthActionType.LOGIN_FAILURE });
      throw error;
    }
  };

  // Logout function - clears token storage and state
  const logout = async (): Promise<void> => {
    try {
      await TokenStorage.clearAll();
      dispatch({ type: AuthActionType.LOGOUT });
    } catch (error) {
      dispatch({ type: AuthActionType.LOGOUT });
      console.error('Error during logout:', error);
    }
  };

  // Restore token function - checks for existing token on app startup
  const restoreToken = async (): Promise<void> => {
    console.log("AuthContext: restoreToken started");
    try {
      dispatch({ type: AuthActionType.SET_LOADING, payload: true });
      
      console.log("AuthContext: calling TokenStorage.getAuthData");
      const { token, user } = await TokenStorage.getAuthData();
      console.log("AuthContext: TokenStorage returned", token ? "Found Token" : "No Token");
      
      if (token && !isTokenExpired(token)) {
        console.log("AuthContext: Token valid, restoring user");
        const userData = user || extractUserFromToken(token);
        dispatch({ 
          type: AuthActionType.RESTORE_TOKEN, 
          payload: { token, user: userData } 
        });
      } else {
        console.log("AuthContext: Token missing or expired");
        if (token && isTokenExpired(token)) {
          await TokenStorage.clearAll();
        }
        dispatch({ 
          type: AuthActionType.RESTORE_TOKEN, 
          payload: { token: null, user: null } 
        });
      }
    } catch (error) {
      console.error('Error restoring token:', error);
      dispatch({ 
        type: AuthActionType.RESTORE_TOKEN, 
        payload: { token: null, user: null } 
      });
    }
    console.log("AuthContext: restoreToken completed");
  };

  // Restore token on app startup
  useEffect(() => {
    restoreToken();
  }, []);

  const contextValue: AuthContextType = {
    state,
    login,
    logout,
    restoreToken,
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook to use authentication context
export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
// Export AuthContext for legacy usage if strictly necessary, but prefer useAuth
export { AuthContext };