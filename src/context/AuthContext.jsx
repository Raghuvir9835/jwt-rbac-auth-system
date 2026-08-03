import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';
import { decodeFakeJwt, isJwtExpired } from '../utils/fakeJwt';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  // Initialize state from stored JWT token on app startup
  useEffect(() => {
    const initializeAuth = () => {
      const storedToken = authService.getToken();

      if (storedToken) {
        if (!isJwtExpired(storedToken)) {
          const decodedUser = decodeFakeJwt(storedToken);
          setToken(storedToken);
          setUser(decodedUser);
          setIsAuthenticated(true);
        } else {
          // Token is expired, clear local storage
          authService.removeToken();
        }
      }
      setLoading(false);
    };

    initializeAuth();
  }, []);

  /**
   * Performs user login
   * @param {string} username 
   * @param {string} password 
   * @returns {Object} result object with success boolean and error message if any
   */
  const loginUser = (username, password) => {
    const response = authService.login(username, password);
    
    if (response.success) {
      authService.setToken(response.token);
      setToken(response.token);
      setUser(response.user);
      setIsAuthenticated(true);
    }
    
    return response;
  };

  /**
   * Performs user logout by purging token and resetting context
   */
  const logoutUser = () => {
    authService.removeToken();
    setToken(null);
    setUser(null);
    setIsAuthenticated(false);
  };

  const value = {
    user,
    token,
    isAuthenticated,
    loading,
    loginUser,
    logoutUser
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
