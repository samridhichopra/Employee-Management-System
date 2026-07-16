import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import Layout from '../components/Layout';
import Loader from '../components/Loader';
import api from '../services/api';

const emptyForm = {
  first_name: '', last_name: '', email: '', phone: '', designation: '',
  department_id: '', salary: '', date_of_joining: '', status: 'ACTIVE', gender: '', address: '',
};

const EmployeeForm = () => {
  const { id } = useParams();
  const isEdit = !!id;
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyForm);
  const [departments, setDepartments] = useState([]);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.get('/departments').then(({ data }) => setDepartments(data.data));
  }, []);

  useEffect(() => {
    if (isEdit) {
      api.get(`/employees/${id}`).then(({ data }) => {
        const e = data.data;
        setForm({
          first_name: e.first_name, last_name: e.last_name, email: e.email,
          phone: e.phone || '', designation: e.designation || '',
          department_id: e.department_id || '', salary: e.salary || '',
          date_of_joining: e.date_of_joining ? e.date_of_joining.split('T')[0] : '',
          status: e.status, gender: e.gender || '', address: e.address || '',
        });
        setLoading(false);
      }).catch(() => {
        toast.error('Employee not found');
        navigate('/employees');
      });
    }
  }, [id, isEdit, navigate]);

  const validate = () => {
    const errs = {};
    if (!form.first_name.trim()) errs.first_name = 'First name is required';
    if (!form.last_name.trim()) errs.last_name = 'Last name is required';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Enter a valid email';
    if (form.salary && Number(form.salary) < 0) errs.salary = 'Salary must be positive';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);
    try {
      if (isEdit) {
        await api.put(`/employees/${id}`, form);
        toast.success('Employee updated');
      } else {
        await api.post('/employees', form);
        toast.success('Employee added');
      }
      navigate('/employees');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Layout title="Loading..."><Loader /></Layout>;

  return (
    <Layout title={isEdit ? 'Edit Employee' : 'Add Employee'}>
      <form onSubmit={handleSubmit} className="card" style={{ maxWidth: 700 }}>
        <div className="grid grid-2">
          <div className="form-group">
            <label className="form-label">First Name</label>
            <input className="input" value={form.first_name} onChange={(e) => setForm({ ...form, first_name: e.target.value })} />
            {errors.first_name && <div className="form-error">{errors.first_name}</div>}
          </div>
          <div className="form-group">
            <label className="form-label">Last Name</label>
            <input className="input" value={form.last_name} onChange={(e) => setForm({ ...form, last_name: e.target.value })} />
            {errors.last_name && <div className="form-error">{errors.last_name}</div>}
          </div>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            {errors.email && <div className="form-error">{errors.email}</div>}
          </div>
          <div className="form-group">
            <label className="form-label">Phone</label>
            <input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Designation</label>
            <input className="input" value={form.designation} onChange={(e) => setForm({ ...form, designation: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Department</label>
            <select className="input" value={form.department_id} onChange={(e) => setForm({ ...form, department_id: e.target.value })}>
              <option value="">Unassigned</option>
              {departments.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Salary</label>
            <input className="input" type="number" value={form.salary} onChange={(e) => setForm({ ...form, salary: e.target.value })} />
            {errors.salary && <div className="form-error">{errors.salary}</div>}
          </div>
          <div className="form-group">
            <label className="form-label">Date of Joining</label>
            <input className="input" type="date" value={form.date_of_joining} onChange={(e) => setForm({ ...form, date_of_joining: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Status</label>
            <select className="input" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
              <option value="ACTIVE">Active</option>
              <option value="INACTIVE">Inactive</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Gender</label>
            <select className="input" value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })}>
              <option value="">—</option>
              <option value="MALE">Male</option>
              <option value="FEMALE">Female</option>
              <option value="OTHER">Other</option>
            </select>
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">Address</label>
          <textarea className="input" rows={3} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : 'Save Employee'}</button>
          <button type="button" className="btn btn-ghost" onClick={() => navigate('/employees')}>Cancel</button>
        </div>
      </form>
    </Layout>
  );
};

export default EmployeeForm;
