import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import Layout from '../components/Layout';
import Loader from '../components/Loader';
import Pagination from '../components/Pagination';
import ConfirmDialog from '../components/ConfirmDialog';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const EmployeeList = () => {
  const { user } = useAuth();
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1 });
  const [filters, setFilters] = useState({ search: '', department_id: '', status: '', sortBy: 'created_at', sortOrder: 'DESC' });
  const [deleteTarget, setDeleteTarget] = useState(null);

  const fetchDepartments = useCallback(async () => {
    const { data } = await api.get('/departments');
    setDepartments(data.data);
  }, []);

  const fetchEmployees = useCallback(async (page = 1) => {
    setLoading(true);
    try {
      const { data } = await api.get('/employees', { params: { ...filters, page, limit: 8 } });
      setEmployees(data.data);
      setPagination({ page: data.pagination.page, totalPages: data.pagination.totalPages });
    } catch (err) {
      toast.error('Failed to load employees');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => { fetchDepartments(); }, [fetchDepartments]);
  useEffect(() => { fetchEmployees(1); }, [fetchEmployees]);

  const handleDelete = async () => {
    try {
      await api.delete(`/employees/${deleteTarget.id}`);
      toast.success('Employee deleted');
      setDeleteTarget(null);
      fetchEmployees(pagination.page);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Delete failed');
    }
  };

  return (
    <Layout title="Employees">
      <div className="page-header">
        <div className="toolbar" style={{ marginBottom: 0 }}>
          <input
            className="input"
            style={{ width: 220 }}
            placeholder="Search name, email, role..."
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          />
          <select className="input" style={{ width: 160 }} value={filters.department_id} onChange={(e) => setFilters({ ...filters, department_id: e.target.value })}>
            <option value="">All Departments</option>
            {departments.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
          </select>
          <select className="input" style={{ width: 140 }} value={filters.status} onChange={(e) => setFilters({ ...filters, status: e.target.value })}>
            <option value="">All Status</option>
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
          </select>
          <select className="input" style={{ width: 160 }} value={`${filters.sortBy}:${filters.sortOrder}`} onChange={(e) => {
            const [sortBy, sortOrder] = e.target.value.split(':');
            setFilters({ ...filters, sortBy, sortOrder });
          }}>
            <option value="created_at:DESC">Newest First</option>
            <option value="first_name:ASC">Name A-Z</option>
            <option value="salary:DESC">Salary High-Low</option>
            <option value="date_of_joining:DESC">Joining Date</option>
          </select>
        </div>
        {user?.role === 'ADMIN' && (
          <Link to="/employees/new" className="btn btn-primary">+ Add Employee</Link>
        )}
      </div>

      <div className="card">
        {loading ? <Loader /> : (
          <>
            <table>
              <thead>
                <tr>
                  <th>Name</th><th>Email</th><th>Department</th><th>Designation</th><th>Status</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((emp) => (
                  <tr key={emp.id}>
                    <td>{emp.first_name} {emp.last_name}</td>
                    <td>{emp.email}</td>
                    <td>{emp.department_name || '—'}</td>
                    <td>{emp.designation || '—'}</td>
                    <td><span className={`badge ${emp.status === 'ACTIVE' ? 'badge-active' : 'badge-inactive'}`}>{emp.status}</span></td>
                    <td style={{ display: 'flex', gap: 8 }}>
                      <Link to={`/employees/${emp.id}`} className="btn btn-ghost" style={{ padding: '5px 10px' }}>View</Link>
                      {user?.role === 'ADMIN' && (
                        <>
                          <Link to={`/employees/${emp.id}/edit`} className="btn btn-ghost" style={{ padding: '5px 10px' }}>Edit</Link>
                          <button className="btn btn-danger" style={{ padding: '5px 10px' }} onClick={() => setDeleteTarget(emp)}>Delete</button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
                {employees.length === 0 && (
                  <tr><td colSpan={6} style={{ textAlign: 'center', color: 'var(--color-text-dim)' }}>No employees found</td></tr>
                )}
              </tbody>
            </table>
            <Pagination page={pagination.page} totalPages={pagination.totalPages} onPageChange={fetchEmployees} />
          </>
        )}
      </div>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete Employee"
        message={`Are you sure you want to delete ${deleteTarget?.first_name} ${deleteTarget?.last_name}? This cannot be undone.`}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        confirmLabel="Delete"
      />
    </Layout>
  );
};

export default EmployeeList;
