import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import Layout from '../components/Layout';
import Loader from '../components/Loader';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const Row = ({ label, value }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--color-border)' }}>
    <span style={{ color: 'var(--color-text-dim)' }}>{label}</span>
    <span>{value || '—'}</span>
  </div>
);

const EmployeeDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/employees/${id}`)
      .then(({ data }) => setEmployee(data.data))
      .catch(() => { toast.error('Employee not found'); navigate('/employees'); })
      .finally(() => setLoading(false));
  }, [id, navigate]);

  if (loading) return <Layout title="Employee Details"><Loader /></Layout>;
  if (!employee) return null;

  return (
    <Layout title="Employee Details">
      <div className="card" style={{ maxWidth: 600 }}>
        <div className="page-header">
          <h2 style={{ margin: 0 }}>{employee.first_name} {employee.last_name}</h2>
          {user?.role === 'ADMIN' && (
            <Link to={`/employees/${id}/edit`} className="btn btn-primary">Edit</Link>
          )}
        </div>
        <Row label="Email" value={employee.email} />
        <Row label="Phone" value={employee.phone} />
        <Row label="Designation" value={employee.designation} />
        <Row label="Department" value={employee.department_name} />
        <Row label="Salary" value={employee.salary ? `₹${Number(employee.salary).toLocaleString()}` : null} />
        <Row label="Date of Joining" value={employee.date_of_joining?.split('T')[0]} />
        <Row label="Status" value={<span className={`badge ${employee.status === 'ACTIVE' ? 'badge-active' : 'badge-inactive'}`}>{employee.status}</span>} />
        <Row label="Gender" value={employee.gender} />
        <Row label="Address" value={employee.address} />
      </div>
      <button className="btn btn-ghost" style={{ marginTop: 16 }} onClick={() => navigate('/employees')}>← Back to list</button>
    </Layout>
  );
};

export default EmployeeDetails;
