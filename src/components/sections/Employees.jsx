/* Employees სექცია — Backend Express API (axios): GET, POST, DELETE */
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import SectionCard from '../ui/SectionCard';
import EmployeeCard from '../ui/EmployeeCard';

const API = 'http://localhost:3001/api/users';

export default function Employees() {
  const [employees, setEmployees]   = useState([]);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState(null);
  const [alert, setAlert]           = useState(null);
  const [search, setSearch]         = useState('');
  const [showForm, setShowForm]     = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm]             = useState({ firstName: '', lastName: '', age: '', position: '', email: '' });

  /* ---- HTTP GET (axios) ---- */
  useEffect(() => {
    axios.get(API)
      .then(res => { setEmployees(res.data); setLoading(false); })
      .catch(() => { setError('ვერ მოხერხდა ჩატვირთვა.'); setLoading(false); });
  }, []);

  /* ---- HTTP DELETE (axios) ---- */
  const handleDelete = (id) => {
    if (!window.confirm('ნამდვილად გსურთ წაშლა?')) return;
    axios.delete(`${API}/${id}`)
      .then(() => {
        setEmployees(prev => prev.filter(u => u._id !== id));
        showAlert('მომხმარებელი წაიშალა (HTTP DELETE)!', 'info');
      })
      .catch(() => showAlert('წაშლისას დაფიქსირდა შეცდომა.', 'error'));
  };

  /* ---- HTTP POST (axios) ---- */
  const handleAdd = (e) => {
    e.preventDefault();
    setSubmitting(true);
    const payload = {
      firstName: form.firstName,
      lastName: form.lastName,
      age: Number(form.age),
      position: form.position,
      email: form.email || undefined,
    };
    axios.post(API, payload)
      .then(res => {
        setEmployees(prev => [res.data, ...prev]);
        setForm({ firstName: '', lastName: '', age: '', position: '', email: '' });
        setShowForm(false);
        showAlert('ახალი მომხმარებელი დაემატა (HTTP POST)!', 'success');
      })
      .catch(() => showAlert('დამატებისას შეცდომა.', 'error'))
      .finally(() => setSubmitting(false));
  };

  const showAlert = (msg, type) => {
    setAlert({ msg, type });
    setTimeout(() => setAlert(null), 5000);
  };

  /* ---- ძებნა ---- */
  const filtered = employees.filter(u => {
    const q = search.toLowerCase();
    const fullName = `${u.firstName || ''} ${u.lastName || ''}`.toLowerCase();
    return (
      fullName.includes(q) ||
      u.email?.toLowerCase().includes(q) ||
      u.position?.toLowerCase().includes(q)
    );
  });

  return (
    <SectionCard id="employees" title="ჩვენი გუნდი / თანამშრომლები">
      <p>
        მომხმარებელთა სია დინამიკურად იტვირთება <strong>Backend Express API</strong>-დან
        (<code>axios</code> — HTTP <code>GET</code>). ასევე ინტეგრირებულია დამატება (<code>POST</code>) და
        წაშლა (<code>DELETE</code>).
      </p>

      {/* Controls */}
      <div className="employees-controls">
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="მოძებნეთ სახელით, მეილით ან კომპანიით..."
          aria-label="თანამშრომლის ძებნა"
        />
        <button
          type="button"
          className="btn-primary-action"
          onClick={() => setShowForm(o => !o)}
        >
          {showForm ? '✕ ფორმის დახურვა' : '+ თანამშრომლის დამატება (POST)'}
        </button>
      </div>

      {/* POST ფორმა */}
      {showForm && (
        <form id="add-employee-form" className="add-employee-card" onSubmit={handleAdd}>
          <h3>ახალი თანამშრომლის დამატება (POST მეთოდი)</h3>
          <div className="form-grid">
            <p>
              <label>სახელი: *
                <input value={form.firstName} onChange={e => setForm(f => ({ ...f, firstName: e.target.value }))}
                  placeholder="მაგ: გიორგი" required />
              </label>
            </p>
            <p>
              <label>გვარი: *
                <input value={form.lastName} onChange={e => setForm(f => ({ ...f, lastName: e.target.value }))}
                  placeholder="მაგ: ბერიძე" required />
              </label>
            </p>
            <p>
              <label>ასაკი: *
                <input type="number" min="0" value={form.age} onChange={e => setForm(f => ({ ...f, age: e.target.value }))}
                  placeholder="მაგ: 25" required />
              </label>
            </p>
            <p>
              <label>პოზიცია: *
                <input value={form.position} onChange={e => setForm(f => ({ ...f, position: e.target.value }))}
                  placeholder="მაგ: Developer" required />
              </label>
            </p>
            <p>
              <label>ელ-ფოსტა:
                <input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  placeholder="giorgi@example.com" />
              </label>
            </p>
          </div>
          <div className="form-actions">
            <button type="submit" disabled={submitting}>
              {submitting ? 'იგზავნება...' : 'დამატება (გაგზავნე POST)'}
            </button>
            <button type="button" className="btn-cancel" onClick={() => setShowForm(false)}>
              გაუქმება
            </button>
          </div>
        </form>
      )}

      {/* Alert */}
      {alert && (
        <div className={`employees-alert ${alert.type}`} role="status">
          {alert.msg}
        </div>
      )}

      {/* Loading / Error / Grid */}
      {loading && (
        <div className="employees-loading">
          <div className="spinner" />
          <p>თანამშრომლების სია იტვირთება სერვერიდან...</p>
        </div>
      )}
      {error && <p style={{ color: '#c62828' }}>{error}</p>}

      {!loading && !error && (
        <div id="employees-grid" className="employees-grid">
          {filtered.length === 0 ? (
            <p style={{ gridColumn: '1 / -1', textAlign: 'center', color: 'var(--text-secondary)', padding: '25px' }}>
              თანამშრომელი ვერ მოიძებნა.
            </p>
          ) : (
            filtered.map(user => (
              <EmployeeCard key={user._id} user={user} onDelete={handleDelete} />
            ))
          )}
        </div>
      )}
    </SectionCard>
  );
}

