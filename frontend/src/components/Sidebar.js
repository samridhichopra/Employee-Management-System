import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const linkStyle = ({ isActive }) => ({
  display: 'block',
  padding: '10px 14px',
  borderRadius: 8,
  marginBottom: 4,
  color: isActive ? '#fff' : 'var(--color-text-dim)',
  background: isActive ? 'var(--color-primary)' : 'transparent',
  fontSize: 14,
  fontWeight: 500,
});

const Sidebar = () => {
  const { user } = useAuth();

  return (
    <aside
      style={{
        width: 220,
        background: 'var(--color-surface)',
        borderRight: '1px solid var(--color-border)',
        padding: '20px 14px',
        flexShrink: 0,
      }}
    >
      <div style={{ fontWeight: 700, fontSize: 18, padding: '0 8px 24px' }}>
        EMS<span style={{ color: 'var(--color-primary)' }}>.</span>
      </div>
      <nav>
        <NavLink to="/dashboard" style={linkStyle}>Dashboard</NavLink>
        <NavLink to="/employees" style={linkStyle}>Employees</NavLink>
        <NavLink to="/departments" style={linkStyle}>Departments</NavLink>
        <NavLink to="/profile" style={linkStyle}>Profile</NavLink>
      </nav>
      {user && (
        <div style={{ position: 'absolute', bottom: 20, fontSize: 12, color: 'var(--color-text-dim)', padding: '0 8px' }}>
          Logged in as <strong style={{ color: 'var(--color-text)' }}>{user.name}</strong>
          <div className={`badge ${user.role === 'ADMIN' ? 'badge-admin' : 'badge-user'}`} style={{ marginTop: 6, display: 'inline-block' }}>
            {user.role}
          </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
