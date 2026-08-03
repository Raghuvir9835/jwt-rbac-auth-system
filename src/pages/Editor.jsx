import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../context/AuthContext';
import { 
  Edit3, 
  FileText, 
  Save, 
  Send, 
  CheckCircle, 
  Clock, 
  Layers 
} from 'lucide-react';
import '../styles/dashboard.css';

const Editor = () => {
  const { user } = useAuth();
  const [title, setTitle] = useState('Implementing RBAC in React with JWT');
  const [content, setContent] = useState('Role-Based Access Control ensures that users only have access to resources necessary for their specific roles...');
  const [status, setStatus] = useState('Draft');
  const [savedMsg, setSavedMsg] = useState('');

  const handleSave = (e) => {
    e.preventDefault();
    setSavedMsg('Article saved successfully at ' + new Date().toLocaleTimeString());
    setTimeout(() => setSavedMsg(''), 3000);
  };

  const handlePublish = () => {
    setStatus('Published');
    setSavedMsg('Article published live to Viewer Workspace!');
    setTimeout(() => setSavedMsg(''), 3000);
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-main">
        <div className="page-header editor-header">
          <div className="header-icon-box editor">
            <Edit3 size={28} />
          </div>
          <div>
            <h1>Editor Content Studio</h1>
            <p>Protected Route: Accessible by Admin and Editor roles.</p>
          </div>
          <span className="role-chip editor">Role: {user?.role}</span>
        </div>

        {savedMsg && (
          <div className="alert alert-success">
            <CheckCircle size={18} />
            <span>{savedMsg}</span>
          </div>
        )}

        <div className="editor-container">
          <div className="editor-form-card">
            <div className="card-header-flex">
              <h3>Article Editor</h3>
              <span className={`status-pill ${status.toLowerCase()}`}>
                <Clock size={14} /> {status}
              </span>
            </div>

            <form onSubmit={handleSave} className="editor-form">
              <div className="form-group">
                <label>Article Title</label>
                <input
                  type="text"
                  className="form-control"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter article title..."
                />
              </div>

              <div className="form-group">
                <label>Content Body</label>
                <textarea
                  className="form-control text-area"
                  rows={6}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Write content here..."
                />
              </div>

              <div className="editor-actions">
                <button type="submit" className="btn-save">
                  <Save size={18} /> Save Draft
                </button>
                <button type="button" onClick={handlePublish} className="btn-publish">
                  <Send size={18} /> Publish Content
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Editor;
