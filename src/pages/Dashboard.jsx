import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import { decodeFakeJwt, isJwtExpired } from '../utils/fakeJwt';
import { ROLES } from '../utils/roles';
import { 
  UserCheck, 
  LogOut, 
  ShieldCheck, 
  Clock, 
  Key, 
  Code, 
  ArrowUpRight, 
  ShieldAlert, 
  Edit3, 
  Eye, 
  CheckCircle2, 
  Copy, 
  Check 
} from 'lucide-react';
import '../styles/dashboard.css';

const Dashboard = () => {
  const { user, token, logoutUser } = useAuth();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const [timeLeft, setTimeLeft] = useState('');

  const decodedPayload = decodeFakeJwt(token);

  // Live timer calculating token time remaining
  useEffect(() => {
    const updateCountdown = () => {
      if (!decodedPayload || !decodedPayload.exp) return;
      const nowSeconds = Math.floor(Date.now() / 1000);
      const remainingSeconds = decodedPayload.exp - nowSeconds;

      if (remainingSeconds <= 0) {
        setTimeLeft('EXPIRED');
      } else {
        const mins = Math.floor(remainingSeconds / 60);
        const secs = remainingSeconds % 60;
        setTimeLeft(`${mins}m ${secs < 10 ? '0' : ''}${secs}s remaining`);
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [decodedPayload]);

  const handleCopyToken = () => {
    if (!token) return;
    navigator.clipboard.writeText(token);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-main">
        {/* Welcome Header */}
        <div className="dashboard-banner">
          <div className="banner-content">
            <div className="welcome-tag">
              <UserCheck size={18} /> Active Session Verified
            </div>
            <h1>Welcome, {user?.name}!</h1>
            <p className="user-role-subtitle">
              Logged in as <strong className={`role-text role-${user?.role?.toLowerCase()}`}>{user?.role}</strong> (Username: <code>{user?.username}</code>)
            </p>
          </div>
          <div className="banner-actions">
            <button onClick={handleLogout} className="btn-logout-banner">
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Stats Metric Cards Grid */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon purple"><ShieldCheck size={24} /></div>
            <div className="stat-info">
              <span className="stat-label">Token Status</span>
              <span className="stat-value status-active">
                <CheckCircle2 size={16} /> Active & Valid
              </span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon teal"><Key size={24} /></div>
            <div className="stat-info">
              <span className="stat-label">Assigned Role</span>
              <span className="stat-value">{user?.role}</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon blue"><Clock size={24} /></div>
            <div className="stat-info">
              <span className="stat-label">Session TTL</span>
              <span className="stat-value countdown-value">{timeLeft || 'Calculating...'}</span>
            </div>
          </div>
        </div>

        {/* Permitted Workspaces Card Grid */}
        <section className="section-block">
          <h2 className="block-title">Your Permitted Workspaces</h2>
          <div className="workspaces-grid">
            
            {/* Admin Workspace Card */}
            <div className={`workspace-card ${user?.role === ROLES.ADMIN ? 'active' : 'disabled'}`}>
              <div className="card-top">
                <div className="ws-icon admin"><ShieldAlert size={24} /></div>
                <span className={`ws-badge ${user?.role === ROLES.ADMIN ? 'granted' : 'locked'}`}>
                  {user?.role === ROLES.ADMIN ? 'Access Granted' : 'Restricted'}
                </span>
              </div>
              <h3>Admin Control Panel</h3>
              <p>System settings, user management, audit logs, and security controls.</p>
              {user?.role === ROLES.ADMIN ? (
                <Link to="/admin" className="ws-link">
                  <span>Open Admin Panel</span> <ArrowUpRight size={16} />
                </Link>
              ) : (
                <span className="ws-locked-note">Requires Admin Role</span>
              )}
            </div>

            {/* Editor Workspace Card */}
            <div className={`workspace-card ${(user?.role === ROLES.ADMIN || user?.role === ROLES.EDITOR) ? 'active' : 'disabled'}`}>
              <div className="card-top">
                <div className="ws-icon editor"><Edit3 size={24} /></div>
                <span className={`ws-badge ${(user?.role === ROLES.ADMIN || user?.role === ROLES.EDITOR) ? 'granted' : 'locked'}`}>
                  {(user?.role === ROLES.ADMIN || user?.role === ROLES.EDITOR) ? 'Access Granted' : 'Restricted'}
                </span>
              </div>
              <h3>Editor Studio</h3>
              <p>Content creation, article drafting, publishing workflow, and updates.</p>
              {(user?.role === ROLES.ADMIN || user?.role === ROLES.EDITOR) ? (
                <Link to="/editor" className="ws-link">
                  <span>Open Editor Studio</span> <ArrowUpRight size={16} />
                </Link>
              ) : (
                <span className="ws-locked-note">Requires Editor or Admin Role</span>
              )}
            </div>

            {/* Viewer Workspace Card */}
            <div className={`workspace-card ${(user?.role === ROLES.ADMIN || user?.role === ROLES.VIEWER) ? 'active' : 'disabled'}`}>
              <div className="card-top">
                <div className="ws-icon viewer"><Eye size={24} /></div>
                <span className={`ws-badge ${(user?.role === ROLES.ADMIN || user?.role === ROLES.VIEWER) ? 'granted' : 'locked'}`}>
                  {(user?.role === ROLES.ADMIN || user?.role === ROLES.VIEWER) ? 'Access Granted' : 'Restricted'}
                </span>
              </div>
              <h3>Viewer Workspace</h3>
              <p>Read-only reports, analytics dashboard, published media, and view mode.</p>
              {(user?.role === ROLES.ADMIN || user?.role === ROLES.VIEWER) ? (
                <Link to="/viewer" className="ws-link">
                  <span>Open Viewer Workspace</span> <ArrowUpRight size={16} />
                </Link>
              ) : (
                <span className="ws-locked-note">Requires Viewer or Admin Role</span>
              )}
            </div>

          </div>
        </section>

        {/* Live JWT Payload & Token Inspector */}
        <section className="section-block">
          <div className="block-header-flex">
            <h2 className="block-title">
              <Code size={20} /> JWT Token & Decoded Payload Inspector
            </h2>
            <button onClick={handleCopyToken} className="btn-copy-token">
              {copied ? <Check size={16} color="#10B981" /> : <Copy size={16} />}
              <span>{copied ? 'Copied Token!' : 'Copy JWT Token'}</span>
            </button>
          </div>

          <div className="token-inspector-container">
            <div className="inspector-column">
              <h4>Decoded Claims (Payload)</h4>
              <pre className="json-code-block">
                {JSON.stringify(decodedPayload, null, 2)}
              </pre>
            </div>

            <div className="inspector-column">
              <h4>Raw Compact JWT String</h4>
              <div className="raw-jwt-box">
                {token ? (
                  <>
                    <span className="jwt-part jwt-header">{token.split('.')[0]}</span>.
                    <span className="jwt-part jwt-payload">{token.split('.')[1]}</span>.
                    <span className="jwt-part jwt-signature">{token.split('.')[2]}</span>
                  </>
                ) : 'No token found'}
              </div>
              <div className="jwt-legend">
                <span className="legend-item"><span className="dot header-dot"></span> Header</span>
                <span className="legend-item"><span className="dot payload-dot"></span> Payload (Claims)</span>
                <span className="legend-item"><span className="dot signature-dot"></span> Signature</span>
              </div>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
};

export default Dashboard;
