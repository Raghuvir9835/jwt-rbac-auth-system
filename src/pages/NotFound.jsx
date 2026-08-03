import React from 'react';
import { Link } from 'react-router-dom';
import { HelpCircle, LayoutDashboard, Home as HomeIcon } from 'lucide-react';
import '../styles/login.css';

const NotFound = () => {
  return (
    <div className="error-page">
      <div className="error-card">
        <div className="error-icon-box warning">
          <HelpCircle size={48} />
        </div>
        <h1>404 - Page Not Found</h1>
        <p className="error-message">
          The page or route you are trying to reach does not exist.
        </p>

        <div className="error-actions">
          <Link to="/dashboard" className="btn-primary-error">
            <LayoutDashboard size={18} />
            <span>Go to Dashboard</span>
          </Link>
          <Link to="/" className="btn-secondary-error">
            <HomeIcon size={18} />
            <span>Go Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
