import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ROLES } from '../utils/roles';
import { 
  LayoutDashboard, 
  ShieldAlert, 
  Edit3, 
  Eye, 
  User, 
  Lock,
  Key,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

const Sidebar = () => {
  const { user } = useAuth();
  const userRole = user?.role;

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <span className="sidebar-label">NAVIGATION MATRIX</span>
      </div>

      <nav className="sidebar-menu">
        <NavLink 
          to="/dashboard" 
          className={({ isActive }) => isActive ? "sidebar-item active" : "sidebar-item"}
        >
          <LayoutDashboard className="sidebar-icon" />
          <span>Dashboard</span>
          <span className="access-tag allowed">All Roles</span>
        </NavLink>

        {/* Admin Link */}
        <NavLink 
          to="/admin" 
          className={({ isActive }) => 
            userRole === ROLES.ADMIN 
              ? (isActive ? "sidebar-item active" : "sidebar-item") 
              : "sidebar-item disabled"
          }
          onClick={(e) => userRole !== ROLES.ADMIN && e.preventDefault()}
        >
          <ShieldAlert className="sidebar-icon" />
          <span>Admin Control</span>
          {userRole === ROLES.ADMIN ? (
            <span className="access-tag allowed">Granted</span>
          ) : (
            <span className="access-tag denied"><Lock size={12} /> Restricted</span>
          )}
        </NavLink>

        {/* Editor Link */}
        <NavLink 
          to="/editor" 
          className={({ isActive }) => 
            (userRole === ROLES.ADMIN || userRole === ROLES.EDITOR)
              ? (isActive ? "sidebar-item active" : "sidebar-item")
              : "sidebar-item disabled"
          }
          onClick={(e) => !(userRole === ROLES.ADMIN || userRole === ROLES.EDITOR) && e.preventDefault()}
        >
          <Edit3 className="sidebar-icon" />
          <span>Editor Studio</span>
          {(userRole === ROLES.ADMIN || userRole === ROLES.EDITOR) ? (
            <span className="access-tag allowed">Granted</span>
          ) : (
            <span className="access-tag denied"><Lock size={12} /> Restricted</span>
          )}
        </NavLink>

        {/* Viewer Link */}
        <NavLink 
          to="/viewer" 
          className={({ isActive }) => 
            (userRole === ROLES.ADMIN || userRole === ROLES.VIEWER)
              ? (isActive ? "sidebar-item active" : "sidebar-item")
              : "sidebar-item disabled"
          }
          onClick={(e) => !(userRole === ROLES.ADMIN || userRole === ROLES.VIEWER) && e.preventDefault()}
        >
          <Eye className="sidebar-icon" />
          <span>Viewer Workspace</span>
          {(userRole === ROLES.ADMIN || userRole === ROLES.VIEWER) ? (
            <span className="access-tag allowed">Granted</span>
          ) : (
            <span className="access-tag denied"><Lock size={12} /> Restricted</span>
          )}
        </NavLink>

        {/* Profile Link */}
        <NavLink 
          to="/profile" 
          className={({ isActive }) => isActive ? "sidebar-item active" : "sidebar-item"}
        >
          <User className="sidebar-icon" />
          <span>My Profile</span>
          <span className="access-tag allowed">All Roles</span>
        </NavLink>
      </nav>

      {/* Role Summary Widget */}
      <div className="sidebar-widget">
        <div className="widget-title">
          <Key size={16} /> Active Session Role
        </div>
        <div className="widget-role-display">
          <span className="role-name">{userRole}</span>
          <span className="role-status">
            <CheckCircle2 size={14} color="#10B981" /> JWT Verified
          </span>
        </div>
        <p className="widget-desc">
          Routes are dynamically guarded using React Router DOM & JWT decoding.
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;
