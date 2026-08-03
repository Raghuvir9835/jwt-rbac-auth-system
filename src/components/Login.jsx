import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/authService';
import { 
  Lock, 
  User, 
  KeyRound, 
  AlertCircle, 
  ArrowRight, 
  ShieldCheck, 
  Zap,
  Info
} from 'lucide-react';
import '../styles/login.css';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { loginUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Redirect target if redirected from a protected route
  const from = location.state?.from?.pathname || '/dashboard';
  const sessionMessage = location.state?.message || '';

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!username.trim() || !password.trim()) {
      setError('Please enter both username and password.');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      const result = loginUser(username, password);

      if (result.success) {
        navigate(from, { replace: true });
      } else {
        setError(result.message || 'Invalid Username or Password');
        setIsLoading(false);
      }
    }, 400); // Subtle synthetic network delay for practical UI feel
  };

  const handleQuickLogin = (demoUsername, demoPassword) => {
    setUsername(demoUsername);
    setPassword(demoPassword);
    setError('');
    
    setIsLoading(true);
    setTimeout(() => {
      const result = loginUser(demoUsername, demoPassword);
      if (result.success) {
        navigate('/dashboard', { replace: true });
      } else {
        setError(result.message);
        setIsLoading(false);
      }
    }, 300);
  };

  const staticUsers = authService.getStaticUsers();

  return (
    <div className="login-page">
      <div className="login-container">
        
        {/* Left Informational Showcase Card */}
        <div className="login-info-card">
          <div className="info-badge">
            <ShieldCheck size={16} /> Experiment #1 & #2 Combined
          </div>
          <h2>JWT Authentication & RBAC System</h2>
          <p className="info-desc">
            A comprehensive stateless security system demonstrating JSON Web Token authentication, 
            Base64 payload encoding, expiration handling, and client-side Role-Based Access Control (RBAC).
          </p>

          <div className="features-list">
            <div className="feature-item">
              <div className="feature-icon"><Zap size={18} /></div>
              <div>
                <h4>Stateless JWT Claims</h4>
                <p>Stores signed JWTs containing user ID, role, and expiration in localStorage.</p>
              </div>
            </div>
            <div className="feature-item">
              <div className="feature-icon"><Lock size={18} /></div>
              <div>
                <h4>Protected Route Guards</h4>
                <p>Prevents unauthorized path navigation with react-router-dom wrappers.</p>
              </div>
            </div>
          </div>

          {/* Preset Credentials Box for College Lab Verification */}
          <div className="preset-credentials-box">
            <div className="preset-title">
              <Info size={16} /> Quick Lab Credentials (Click to Auto-Fill):
            </div>
            <div className="preset-buttons">
              {staticUsers.map((u) => (
                <button
                  key={u.id}
                  type="button"
                  className={`btn-preset preset-${u.role.toLowerCase()}`}
                  onClick={() => handleQuickLogin(u.username, u.password)}
                >
                  <span className="preset-role">{u.role}</span>
                  <span className="preset-user">{u.username}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Form Card */}
        <div className="login-form-card">
          <div className="form-header">
            <div className="form-avatar">
              <KeyRound size={28} />
            </div>
            <h3>Account Sign In</h3>
            <p>Enter your credentials to generate a JWT token</p>
          </div>

          {sessionMessage && (
            <div className="alert alert-warning">
              <AlertCircle size={18} />
              <span>{sessionMessage}</span>
            </div>
          )}

          {error && (
            <div className="alert alert-danger" id="login-error-alert">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label htmlFor="username">Username</label>
              <div className="input-wrapper">
                <User className="input-icon" size={18} />
                <input
                  type="text"
                  id="username"
                  className="form-control"
                  placeholder="e.g. admin, editor, viewer"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  autoComplete="username"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="input-wrapper">
                <Lock className="input-icon" size={18} />
                <input
                  type="password"
                  id="password"
                  className="form-control"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                />
              </div>
            </div>

            <button type="submit" className="btn-submit" disabled={isLoading}>
              {isLoading ? (
                <span className="spinner">Authenticating...</span>
              ) : (
                <>
                  <span>Authenticate & Generate JWT</span>
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          <div className="form-footer">
            <p>Mock JWT payload will be decoded and stored in <code>localStorage</code>.</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Login;
