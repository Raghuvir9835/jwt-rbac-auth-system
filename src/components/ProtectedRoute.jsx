import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { isJwtExpired } from '../utils/fakeJwt';

/**
 * Higher-Order Route Guard for Role-Based Access Control
 * @param {Object} props
 * @param {React.ReactNode} props.children - Child component to render if authorized
 * @param {Array<string>|string} [props.allowedRoles] - Roles permitted to view this route
 */
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { isAuthenticated, token, user } = useAuth();
  const location = useLocation();

  // 1. Check if token exists and user is authenticated
  if (!isAuthenticated || !token) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // 2. Check if token has expired
  if (isJwtExpired(token)) {
    return <Navigate to="/login" state={{ from: location, message: 'Session expired. Please log in again.' }} replace />;
  }

  // 3. Check Role Permissions if specified
  if (allowedRoles && allowedRoles.length > 0) {
    const rolesArray = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles];
    
    // Check if logged-in user's role is in allowedRoles list
    const hasRole = rolesArray.includes(user?.role);
    
    if (!hasRole) {
      // Redirect to unauthorized page if role fails
      return <Navigate to="/unauthorized" replace />;
    }
  }

  // If all checks pass, render protected child component
  return children;
};

export default ProtectedRoute;
