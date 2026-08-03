import { generateFakeJwt, decodeFakeJwt, isJwtExpired } from '../utils/fakeJwt';
import { ROLES } from '../utils/roles';

// Key used in localStorage
const TOKEN_KEY = 'jwt_auth_token';

// Static users database for practical simulation
const USERS_DB = [
  {
    id: 1,
    name: 'System Administrator',
    username: 'admin',
    password: 'admin123',
    role: ROLES.ADMIN,
    email: 'admin@system.local'
  },
  {
    id: 2,
    name: 'Content Editor',
    username: 'editor',
    password: 'editor123',
    role: ROLES.EDITOR,
    email: 'editor@system.local'
  },
  {
    id: 3,
    name: 'Standard Viewer',
    username: 'viewer',
    password: 'viewer123',
    role: ROLES.VIEWER,
    email: 'viewer@system.local'
  }
];

export const authService = {
  /**
   * Authenticates user against static database and returns a fake JWT token
   * @param {string} username 
   * @param {string} password 
   * @returns {Object} { success: boolean, token?: string, message?: string }
   */
  login: (username, password) => {
    const user = USERS_DB.find(
      (u) => u.username.toLowerCase() === username.trim().toLowerCase() && u.password === password
    );

    if (!user) {
      return {
        success: false,
        message: 'Invalid Username or Password'
      };
    }

    // Generate JWT token valid for 60 minutes
    const token = generateFakeJwt({
      id: user.id,
      name: user.name,
      username: user.username,
      role: user.role
    }, 60);

    // Save login timestamp in local storage for detailed profile UI display
    localStorage.setItem('login_time', new Date().toLocaleTimeString() + ' (' + new Date().toLocaleDateString() + ')');

    return {
      success: true,
      token,
      user: {
        id: user.id,
        name: user.name,
        username: user.username,
        role: user.role,
        email: user.email
      }
    };
  },

  /**
   * Save JWT token to localStorage
   */
  setToken: (token) => {
    localStorage.setItem(TOKEN_KEY, token);
  },

  /**
   * Get stored JWT token from localStorage
   */
  getToken: () => {
    return localStorage.getItem(TOKEN_KEY);
  },

  /**
   * Remove JWT token and login timestamp from localStorage
   */
  removeToken: () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem('login_time');
  },

  /**
   * Get current authenticated user details from stored token
   */
  getCurrentUser: () => {
    const token = authService.getToken();
    if (!token) return null;
    if (isJwtExpired(token)) {
      authService.removeToken();
      return null;
    }
    return decodeFakeJwt(token);
  },

  /**
   * Get static users list (for quick-fill buttons or admin preview)
   */
  getStaticUsers: () => USERS_DB
};
