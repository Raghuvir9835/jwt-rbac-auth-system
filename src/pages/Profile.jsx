import React from 'react';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../context/AuthContext';
import { decodeFakeJwt } from '../utils/fakeJwt';
import { 
  User, 
  Key, 
  Clock, 
  ShieldCheck, 
  Calendar, 
  Mail, 
  Code,
  CheckCircle2
} from 'lucide-react';
import '../styles/dashboard.css';

const Profile = () => {
  const { user, token } = useAuth();
  const decoded = decodeFakeJwt(token);

  const loginTime = localStorage.getItem('login_time') || 'Active Session';
  
  const formatExpiryTime = (expSeconds) => {
    if (!expSeconds) return 'N/A';
    return new Date(expSeconds * 1000).toLocaleString();
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-main">
        <div className="page-header profile-header">
          <div className="header-icon-box profile">
            <User size={28} />
          </div>
          <div>
            <h1>User Profile Details</h1>
            <p>Session Identity & Decoded JWT Claims</p>
          </div>
          <span className="role-chip profile">Role: {user?.role}</span>
        </div>

        <div className="profile-container">
          
          {/* Main User Card */}
          <div className="profile-card">
            <div className="profile-avatar-large">
              {user?.name?.charAt(0) || 'U'}
            </div>
            <h2>{user?.name}</h2>
            <p className="profile-username">@{user?.username}</p>
            
            <div className={`role-badge badge-lg badge-${user?.role?.toLowerCase()}`}>
              <ShieldCheck size={16} /> {user?.role} Role
            </div>

            <div className="profile-details-grid">
              <div className="detail-item">
                <span className="detail-label"><User size={16} /> Full Name</span>
                <span className="detail-value">{user?.name}</span>
              </div>

              <div className="detail-item">
                <span className="detail-label"><Key size={16} /> Username</span>
                <span className="detail-value"><code>{user?.username}</code></span>
              </div>

              <div className="detail-item">
                <span className="detail-label"><ShieldCheck size={16} /> User Role</span>
                <span className="detail-value"><strong>{user?.role}</strong></span>
              </div>

              <div className="detail-item">
                <span className="detail-label"><Clock size={16} /> Login Time</span>
                <span className="detail-value">{loginTime}</span>
              </div>

              <div className="detail-item">
                <span className="detail-label"><Calendar size={16} /> Token Expiration</span>
                <span className="detail-value text-gold">{formatExpiryTime(decoded?.exp)}</span>
              </div>

              <div className="detail-item">
                <span className="detail-label"><CheckCircle2 size={16} /> JWT Status</span>
                <span className="detail-value text-green">Verified & Stored in localStorage</span>
              </div>
            </div>
          </div>

          {/* Token Claims JSON Box */}
          <div className="profile-claims-card">
            <h3><Code size={20} /> Decoded JWT Token Payload</h3>
            <p className="claims-subtext">Stateless user claims extracted from JWT payload</p>
            <pre className="json-code-block">
              {JSON.stringify(decoded, null, 2)}
            </pre>
          </div>

        </div>
      </main>
    </div>
  );
};

export default Profile;
