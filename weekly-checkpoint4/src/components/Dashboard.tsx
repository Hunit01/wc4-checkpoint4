/**
 * Dashboard Component
 * Protected page shown after successful JWT login
 * Displays student info and handles logout
 */
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { getUser, removeToken } from '../utils/auth';
import './Auth.css';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const user = getUser();

  // ── Logout Handler ─────────────────────────────────────────────────────────
  const handleLogout = () => {
    removeToken();         // Clear JWT + user from localStorage
    navigate('/login');   // Redirect to login page
  };

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <div className="auth-container">
      <div className="auth-card dashboard-card">
        <div className="auth-header">
          <h1>🎉 Welcome!</h1>
          <p>You are successfully logged in</p>
        </div>

        {user && (
          <div className="user-info">
            <div className="info-row">
              <span className="info-label">Student ID</span>
              <span className="info-value">{user.id}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Name</span>
              <span className="info-value">{user.name}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Email</span>
              <span className="info-value">{user.email}</span>
            </div>
            {user.gender && (
              <div className="info-row">
                <span className="info-label">Gender</span>
                <span className="info-value">{user.gender}</span>
              </div>
            )}
            {user.contactNumber && (
              <div className="info-row">
                <span className="info-label">Contact</span>
                <span className="info-value">{user.contactNumber}</span>
              </div>
            )}
          </div>
        )}

        <button onClick={handleLogout} className="btn-danger">
          Logout
        </button>
      </div>
    </div>
  );
};

export default Dashboard;