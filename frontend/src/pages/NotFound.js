import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', gap: 10 }}>
    <h1 style={{ fontSize: 72, margin: 0, color: 'var(--color-primary)' }}>404</h1>
    <p style={{ color: 'var(--color-text-dim)' }}>The page you're looking for doesn't exist.</p>
    <Link to="/dashboard" className="btn btn-primary">Back to Dashboard</Link>
  </div>
);

export default NotFound;
