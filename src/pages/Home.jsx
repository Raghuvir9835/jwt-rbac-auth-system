import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  ShieldCheck, 
  Key, 
  Lock, 
  UserCheck, 
  CheckCircle, 
  XCircle, 
  ArrowRight,
  Sparkles,
  Layers,
  Database
} from 'lucide-react';

const Home = () => {
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="home-page">
      <div className="hero-section">
        <div className="hero-badge">
          <Sparkles size={16} /> Web Security Practical Experiment
        </div>
        <h1 className="hero-title">
          JWT Authentication & Role-Based Access Control
        </h1>
        <p className="hero-subtitle">
          Demonstrating stateless authorization, client-side JWT decoding, dynamic routes, and permission guards in modern React.js.
        </p>

        <div className="hero-cta">
          {isAuthenticated ? (
            <Link to="/dashboard" className="btn-hero-primary">
              <span>Go to Dashboard ({user?.name})</span>
              <ArrowRight size={18} />
            </Link>
          ) : (
            <Link to="/login" className="btn-hero-primary">
              <span>Launch Security Demo</span>
              <ArrowRight size={18} />
            </Link>
          )}
          <a href="#matrix" className="btn-hero-secondary">
            View RBAC Matrix
          </a>
        </div>
      </div>

      {/* Concept Architecture Cards */}
      <section className="concepts-section">
        <h2 className="section-heading">Core Security Concepts</h2>
        <div className="concepts-grid">
          <div className="concept-card">
            <div className="concept-icon purple">
              <Key size={24} />
            </div>
            <h3>1. JSON Web Tokens (JWT)</h3>
            <p>
              Stateless security tokens consisting of Header, Payload, and Signature. Encodes user identity and expiration timestamp directly in Base64 strings.
            </p>
          </div>

          <div className="concept-card">
            <div className="concept-icon teal">
              <Lock size={24} />
            </div>
            <h3>2. Role-Based Access Control</h3>
            <p>
              Security model restricting system access to authorized users based on designated roles (Admin, Editor, Viewer).
            </p>
          </div>

          <div className="concept-card">
            <div className="concept-icon blue">
              <ShieldCheck size={24} />
            </div>
            <h3>3. Protected Route Guards</h3>
            <p>
              React Router DOM higher-order components that intercept navigation and enforce valid JWT token & role permissions.
            </p>
          </div>
        </div>
      </section>

      {/* Permission Access Matrix Table */}
      <section id="matrix" className="matrix-section">
        <h2 className="section-heading">RBAC Access Permission Matrix</h2>
        <p className="section-subtext">Comprehensive overview of route access permissions per user role</p>
        
        <div className="table-responsive">
          <table className="matrix-table">
            <thead>
              <tr>
                <th>Route Path</th>
                <th>Admin</th>
                <th>Editor</th>
                <th>Viewer</th>
                <th>Public / Guest</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>/</code> (Home)</td>
                <td><CheckCircle size={18} className="icon-allowed" /> Allowed</td>
                <td><CheckCircle size={18} className="icon-allowed" /> Allowed</td>
                <td><CheckCircle size={18} className="icon-allowed" /> Allowed</td>
                <td><CheckCircle size={18} className="icon-allowed" /> Allowed</td>
              </tr>
              <tr>
                <td><code>/login</code></td>
                <td><CheckCircle size={18} className="icon-allowed" /> Allowed</td>
                <td><CheckCircle size={18} className="icon-allowed" /> Allowed</td>
                <td><CheckCircle size={18} className="icon-allowed" /> Allowed</td>
                <td><CheckCircle size={18} className="icon-allowed" /> Allowed</td>
              </tr>
              <tr>
                <td><code>/dashboard</code></td>
                <td><CheckCircle size={18} className="icon-allowed" /> Allowed</td>
                <td><CheckCircle size={18} className="icon-allowed" /> Allowed</td>
                <td><CheckCircle size={18} className="icon-allowed" /> Allowed</td>
                <td><XCircle size={18} className="icon-denied" /> Redirect to Login</td>
              </tr>
              <tr>
                <td><code>/admin</code></td>
                <td><CheckCircle size={18} className="icon-allowed" /> Full Control</td>
                <td><XCircle size={18} className="icon-denied" /> 403 Forbidden</td>
                <td><XCircle size={18} className="icon-denied" /> 403 Forbidden</td>
                <td><XCircle size={18} className="icon-denied" /> Redirect to Login</td>
              </tr>
              <tr>
                <td><code>/editor</code></td>
                <td><CheckCircle size={18} className="icon-allowed" /> Full Control</td>
                <td><CheckCircle size={18} className="icon-allowed" /> Edit Rights</td>
                <td><XCircle size={18} className="icon-denied" /> 403 Forbidden</td>
                <td><XCircle size={18} className="icon-denied" /> Redirect to Login</td>
              </tr>
              <tr>
                <td><code>/viewer</code></td>
                <td><CheckCircle size={18} className="icon-allowed" /> Full Control</td>
                <td><XCircle size={18} className="icon-allowed" /> View Only</td>
                <td><CheckCircle size={18} className="icon-allowed" /> View Only</td>
                <td><XCircle size={18} className="icon-denied" /> Redirect to Login</td>
              </tr>
              <tr>
                <td><code>/profile</code></td>
                <td><CheckCircle size={18} className="icon-allowed" /> Allowed</td>
                <td><CheckCircle size={18} className="icon-allowed" /> Allowed</td>
                <td><CheckCircle size={18} className="icon-allowed" /> Allowed</td>
                <td><XCircle size={18} className="icon-denied" /> Redirect to Login</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default Home;
