import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, ArrowLeft, Lock, LayoutDashboard } from 'lucide-react';
import '../styles/login.css';

const Unauthorized = () => {
  return (
    <div className="error-page">
      <div className="error-card">
        <div className="error-icon-box danger">
          <ShieldAlert size={48} />
          <Lock className="lock-sub-icon" size={20} />
        </div>
        <h1>Access Denied (403)</h1>
        <p className="error-message">
          You don't have permission to access this page.
        </p>
        <p className="error-subtext">
          Your current user role does not possess the required privilege level for this route.
        </p>

        <div className="error-actions">
          <Link to="/dashboard" className="btn-primary-error">
            <LayoutDashboard size={18} />
            <span>Return to Dashboard</span>
          </Link>
          <Link to="/" className="btn-secondary-error">
            <ArrowLeft size={18} />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Unauthorized;
