import React from 'react';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../context/AuthContext';
import { 
  ShieldAlert, 
  Users, 
  Key, 
  Settings, 
  CheckCircle2, 
  Activity, 
  Lock,
  UserCheck,
  Server
} from 'lucide-react';
import '../styles/dashboard.css';

const Admin = () => {
  const { user } = useAuth();

  const mockUserList = [
    { id: 1, name: 'System Administrator', username: 'admin', role: 'Admin', status: 'Active', lastLogin: 'Just Now' },
    { id: 2, name: 'Content Editor', username: 'editor', role: 'Editor', status: 'Active', lastLogin: '10 mins ago' },
    { id: 3, name: 'Standard Viewer', username: 'viewer', role: 'Viewer', status: 'Active', lastLogin: '1 hour ago' }
  ];

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-main">
        <div className="page-header admin-header">
          <div className="header-icon-box admin">
            <ShieldAlert size={28} />
          </div>
          <div>
            <h1>Admin Control Center</h1>
            <p>Protected Route: Exclusive workspace accessible only by Admin role users.</p>
          </div>
          <span className="role-chip admin">Role: {user?.role}</span>
        </div>

        {/* System Health Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon purple"><Users size={24} /></div>
            <div className="stat-info">
              <span className="stat-label">Total Accounts</span>
              <span className="stat-value">3 Registered</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon teal"><Activity size={24} /></div>
            <div className="stat-info">
              <span className="stat-label">Security Protocol</span>
              <span className="stat-value">JWT HS256</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon blue"><Server size={24} /></div>
            <div className="stat-info">
              <span className="stat-label">Access State</span>
              <span className="stat-value text-green">100% Secure</span>
            </div>
          </div>
        </div>

        {/* User Management Table */}
        <section className="section-block">
          <h2 className="block-title">System User Directory</h2>
          <div className="table-responsive">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Full Name</th>
                  <th>Username</th>
                  <th>Assigned Role</th>
                  <th>Status</th>
                  <th>Last Session</th>
                </tr>
              </thead>
              <tbody>
                {mockUserList.map((u) => (
                  <tr key={u.id}>
                    <td>#{u.id}</td>
                    <td><strong>{u.name}</strong></td>
                    <td><code>{u.username}</code></td>
                    <td>
                      <span className={`role-badge badge-${u.role.toLowerCase()}`}>
                        {u.role}
                      </span>
                    </td>
                    <td>
                      <span className="status-indicator active">
                        <CheckCircle2 size={14} /> {u.status}
                      </span>
                    </td>
                    <td>{u.lastLogin}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Admin Audit & Privilege Logs */}
        <section className="section-block">
          <h2 className="block-title">Admin Privilege Log</h2>
          <div className="audit-list">
            <div className="audit-item">
              <span className="audit-time">00:01:12</span>
              <span className="audit-text">Route guard passed for <strong>/admin</strong> (Claims Verified)</span>
            </div>
            <div className="audit-item">
              <span className="audit-time">00:00:45</span>
              <span className="audit-text">JWT signature validated successfully using Base64 decode</span>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
};

export default Admin;
