/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useReducer } from 'react';
import api from '../api/axios';

const AuthContext = createContext();

const getStoredUser = () => {
  const userStr = localStorage.getItem('user');
  if (!userStr) return null;

  try {
    return JSON.parse(userStr);
  } catch (error) {
    localStorage.removeItem('user');
    return null;
  }
};

const storedUser = getStoredUser();

const initialState = {
  user: storedUser,
  isAuthenticated: !!storedUser,
  role: storedUser?.role || null,
  loading: false,
  error: null,
};

const authReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN_REQUEST':
    case 'REGISTER_REQUEST':
      return { ...state, loading: true, error: null };
    case 'LOGIN_SUCCESS':
    case 'REGISTER_SUCCESS':
    case 'SYNC_USER':
      localStorage.setItem('user', JSON.stringify(action.payload));
      return {
        ...state,
        loading: false,
        isAuthenticated: true,
        user: action.payload,
        role: action.payload.role,
        error: null,
      };
    case 'LOGIN_FAILURE':
    case 'REGISTER_FAILURE':
      return { ...state, loading: false, error: action.payload };
    case 'LOGOUT':
      localStorage.removeItem('user');
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        role: null,
        loading: false,
        error: null,
      };
    case 'CLEAR_ERROR':
      return { ...state, error: null };
    default:
      return state;
  }
};

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  React.useEffect(() => {
    const syncUserProfile = async () => {
      if (!state.user?.token) return;

      try {
        const { data } = await api.get('/auth/me');
        const syncedUser = {
          ...state.user,
          _id: data._id,
          name: data.name,
          email: data.email,
          role: data.role,
        };

        if (
          state.user._id !== syncedUser._id ||
          state.user.name !== syncedUser.name ||
          state.user.email !== syncedUser.email ||
          state.user.role !== syncedUser.role
        ) {
          dispatch({ type: 'SYNC_USER', payload: syncedUser });
        }
      } catch (error) {
        if (error.response?.status === 401) {
          dispatch({ type: 'LOGOUT' });
        }
      }
    };

    syncUserProfile();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const login = async (email, password) => {
    try {
      dispatch({ type: 'LOGIN_REQUEST' });
      const { data } = await api.post('/auth/login', { email, password });
      dispatch({ type: 'LOGIN_SUCCESS', payload: data });
      return true;
    } catch (error) {
      dispatch({ 
        type: 'LOGIN_FAILURE', 
        payload: error.response?.data?.message || 'Login failed' 
      });
      return false;
    }
  };

  const register = async (name, email, password, role) => {
    try {
      dispatch({ type: 'REGISTER_REQUEST' });
      const { data } = await api.post('/auth/register', { name, email, password, role });
      dispatch({ type: 'REGISTER_SUCCESS', payload: data });
      return true;
    } catch (error) {
      dispatch({ 
        type: 'REGISTER_FAILURE', 
        payload: error.response?.data?.message || 'Registration failed' 
      });
      return false;
    }
  };

  const logout = () => {
    dispatch({ type: 'LOGOUT' });
  };

  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' });
  };

  return (
    <AuthContext.Provider value={{ ...state, login, register, logout, clearError }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
