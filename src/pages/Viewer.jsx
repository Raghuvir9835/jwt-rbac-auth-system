import React from 'react';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../context/AuthContext';
import { 
  Eye, 
  BookOpen, 
  FileText, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck,
  TrendingUp
} from 'lucide-react';
import '../styles/dashboard.css';

const Viewer = () => {
  const { user } = useAuth();

  const articles = [
    {
      id: 1,
      title: 'Understanding JSON Web Tokens (JWT) Architecture',
      category: 'Security',
      author: 'Admin',
      readTime: '4 min read',
      date: 'Aug 2026',
      summary: 'JWTs are compact, URL-safe means of representing claims to be transferred between two parties statelessly.'
    },
    {
      id: 2,
      title: 'Role-Based Access Control Best Practices in React',
      category: 'Architecture',
      author: 'Editor',
      readTime: '6 min read',
      date: 'Aug 2026',
      summary: 'How to combine React Context API and ProtectedRoute wrappers to control interface rendering and route navigation.'
    }
  ];

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-main">
        <div className="page-header viewer-header">
          <div className="header-icon-box viewer">
            <Eye size={28} />
          </div>
          <div>
            <h1>Viewer Workspace</h1>
            <p>Protected Route: Read-only access workspace for Viewer and Admin roles.</p>
          </div>
          <span className="role-chip viewer">Role: {user?.role}</span>
        </div>

        {/* Read-Only Analytics Metric Grid */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon green"><BookOpen size={24} /></div>
            <div className="stat-info">
              <span className="stat-label">Published Reports</span>
              <span className="stat-value">2 Active Documents</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon blue"><TrendingUp size={24} /></div>
            <div className="stat-info">
              <span className="stat-label">Read Permission</span>
              <span className="stat-value text-green">Read-Only Granted</span>
            </div>
          </div>
        </div>

        {/* Published Articles Section */}
        <section className="section-block">
          <h2 className="block-title">Published Articles Directory</h2>
          <div className="articles-grid">
            {articles.map((article) => (
              <div key={article.id} className="article-card">
                <div className="article-tag">{article.category}</div>
                <h3>{article.title}</h3>
                <p>{article.summary}</p>
                <div className="article-footer">
                  <span>Author: {article.author}</span>
                  <span>{article.readTime}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Viewer;
