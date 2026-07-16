import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import Layout from '../components/Layout';
import Loader from '../components/Loader';
import api from '../services/api';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get('/dashboard/stats');
        setStats(data.data);
      } catch (err) {
        toast.error('Failed to load dashboard stats');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <Layout title="Dashboard"><Loader /></Layout>;

  return (
    <Layout title="Dashboard">
      <div className="grid grid-4" style={{ marginBottom: 24 }}>
        <div className="card stat-card">
          <span className="stat-label">Total Employees</span>
          <span className="stat-value">{stats.total}</span>
        </div>
        <div className="card stat-card">
          <span className="stat-label">Active Employees</span>
          <span className="stat-value" style={{ color: 'var(--color-accent)' }}>{stats.active}</span>
        </div>
        <div className="card stat-card">
          <span className="stat-label">Inactive Employees</span>
          <span className="stat-value" style={{ color: 'var(--color-danger)' }}>{stats.inactive}</span>
        </div>
        <div className="card stat-card">
          <span className="stat-label">Departments</span>
          <span className="stat-value">{stats.departmentWise.length}</span>
        </div>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h3 style={{ marginTop: 0 }}>Department-wise Count</h3>
          {stats.departmentWise.map((d) => (
            <div key={d.department} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--color-border)' }}>
              <span>{d.department}</span>
              <strong>{d.count}</strong>
            </div>
          ))}
        </div>

        <div className="card">
          <h3 style={{ marginTop: 0 }}>Recently Added Employees</h3>
          {stats.recent.length === 0 && <p style={{ color: 'var(--color-text-dim)' }}>No employees yet.</p>}
          {stats.recent.map((e) => (
            <div key={e.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--color-border)' }}>
              <span>{e.first_name} {e.last_name} <span style={{ color: 'var(--color-text-dim)' }}>({e.designation || '—'})</span></span>
              <span style={{ color: 'var(--color-text-dim)', fontSize: 13 }}>{e.department_name || 'Unassigned'}</span>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
