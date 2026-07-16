import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import Layout from '../components/Layout';
import Loader from '../components/Loader';
import ConfirmDialog from '../components/ConfirmDialog';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const Departments = () => {
  const { user } = useAuth();
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: '', description: '' });
  const [editingId, setEditingId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [saving, setSaving] = useState(false);

  const fetchDepartments = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/departments');
      setDepartments(data.data);
    } catch {
      toast.error('Failed to load departments');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchDepartments(); }, []);

  const resetForm = () => { setForm({ name: '', description: '' }); setEditingId(null); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return toast.error('Department name is required');
    setSaving(true);
    try {
      if (editingId) {
        await api.put(`/departments/${editingId}`, form);
        toast.success('Department updated');
      } else {
        await api.post('/departments', form);
        toast.success('Department created');
      }
      resetForm();
      fetchDepartments();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (dept) => {
    setForm({ name: dept.name, description: dept.description || '' });
    setEditingId(dept.id);
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/departments/${deleteTarget.id}`);
      toast.success('Department deleted');
      setDeleteTarget(null);
      fetchDepartments();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Delete failed (employees may be assigned)');
    }
  };

  return (
    <Layout title="Departments">
      <div className="grid grid-2" style={{ alignItems: 'start' }}>
        <div className="card">
          <h3 style={{ marginTop: 0 }}>All Departments</h3>
          {loading ? <Loader /> : (
            <table>
              <thead><tr><th>Name</th><th>Description</th><th>Employees</th>{user?.role === 'ADMIN' && <th>Actions</th>}</tr></thead>
              <tbody>
                {departments.map((d) => (
                  <tr key={d.id}>
                    <td>{d.name}</td>
                    <td>{d.description || '—'}</td>
                    <td>{d.employee_count}</td>
                    {user?.role === 'ADMIN' && (
                      <td style={{ display: 'flex', gap: 8 }}>
                        <button className="btn btn-ghost" style={{ padding: '5px 10px' }} onClick={() => handleEdit(d)}>Edit</button>
                        <button className="btn btn-danger" style={{ padding: '5px 10px' }} onClick={() => setDeleteTarget(d)}>Delete</button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {user?.role === 'ADMIN' && (
          <form className="card" onSubmit={handleSubmit}>
            <h3 style={{ marginTop: 0 }}>{editingId ? 'Edit Department' : 'Add Department'}</h3>
            <div className="form-group">
              <label className="form-label">Name</label>
              <input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea className="input" rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : editingId ? 'Update' : 'Create'}</button>
              {editingId && <button type="button" className="btn btn-ghost" onClick={resetForm}>Cancel</button>}
            </div>
          </form>
        )}
      </div>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete Department"
        message={`Delete "${deleteTarget?.name}"? Employees in this department will become unassigned.`}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        confirmLabel="Delete"
      />
    </Layout>
  );
};

export default Departments;
