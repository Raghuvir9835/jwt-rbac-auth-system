import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ROLES } from '../utils/roles';
import { 
  Shield, 
  LayoutDashboard, 
  ShieldAlert, 
  Edit3, 
  Eye, 
  User, 
  LogOut, 
  LogIn, 
  Home as HomeIcon,
  Sparkles
} from 'lucide-react';
import '../styles/navbar.css';

const Navbar = () => {
  const { user, isAuthenticated, logoutUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  const getRoleBadgeClass = (role) => {
    switch (role) {
      case ROLES.ADMIN: return 'badge-admin';
      case ROLES.EDITOR: return 'badge-editor';
      case ROLES.VIEWER: return 'badge-viewer';
      default: return 'badge-default';
    }
  };

  return (
    <header className="navbar">
      <div className="navbar-container">
        {/* Brand Brand Logo */}
        <NavLink to="/" className="navbar-brand">
          <div className="brand-icon-wrapper">
            <Shield className="brand-icon" />
            <Sparkles className="sparkle-icon" />
          </div>
          <div className="brand-text">
            <span className="brand-title">AuthGuard</span>
            <span className="brand-subtitle">JWT & RBAC System</span>
          </div>
        </NavLink>

        {/* Dynamic Navigation Links Based on User Role */}
        <nav className="navbar-nav">
          {!isAuthenticated ? (
            <>
              <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                <HomeIcon className="nav-icon" />
                <span>Home</span>
              </NavLink>
              <NavLink to="/login" className="btn-login-nav">
                <LogIn className="nav-icon" />
                <span>Login</span>
              </NavLink>
            </>
          ) : (
            <>
              {/* Dashboard is accessible to all logged-in roles */}
              <NavLink to="/dashboard" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                <LayoutDashboard className="nav-icon" />
                <span>Dashboard</span>
              </NavLink>

              {/* Admin Menu Item (Admin only) */}
              {user?.role === ROLES.ADMIN && (
                <NavLink to="/admin" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                  <ShieldAlert className="nav-icon" />
                  <span>Admin</span>
                </NavLink>
              )}

              {/* Editor Menu Item (Admin & Editor) */}
              {(user?.role === ROLES.ADMIN || user?.role === ROLES.EDITOR) && (
                <NavLink to="/editor" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                  <Edit3 className="nav-icon" />
                  <span>Editor</span>
                </NavLink>
              )}

              {/* Viewer Menu Item (Admin & Viewer) */}
              {(user?.role === ROLES.ADMIN || user?.role === ROLES.VIEWER) && (
                <NavLink to="/viewer" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                  <Eye className="nav-icon" />
                  <span>Viewer</span>
                </NavLink>
              )}

              {/* Profile Page (All Roles) */}
              <NavLink to="/profile" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                <User className="nav-icon" />
                <span>Profile</span>
              </NavLink>
            </>
          )}
        </nav>

        {/* Right User Actions Pill */}
        {isAuthenticated && (
          <div className="navbar-user-section">
            <div className="user-info-pill">
              <div className="user-avatar">
                {user?.name?.charAt(0) || 'U'}
              </div>
              <div className="user-details">
                <span className="user-name">{user?.name}</span>
                <span className={`role-badge ${getRoleBadgeClass(user?.role)}`}>
                  {user?.role}
                </span>
              </div>
            </div>
            <button 
              onClick={handleLogout} 
              className="btn-logout-nav" 
              title="Logout from session"
            >
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
