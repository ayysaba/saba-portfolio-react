import React, { useState, useEffect } from 'react';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export default function UsersPage({ token, onUnauthorized, onGoAuth }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [alert, setAlert] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    age: '',
    position: '',
    email: '',
  });
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState(null);

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }

    setLoading(true);
    fetch(`${API_BASE}/users`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(async (res) => {
        if (res.status === 401) {
          onUnauthorized();
          throw new Error('ავტორიზაცია აუცილებელია');
        }
        if (!res.ok) throw new Error('მონაცემების ჩატვირთვა ვერ მოხერხდა');
        return res.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setAlert({ type: 'error', text: err.message });
        setLoading(false);
      });
  }, [token]);

  const handleAdd = async (e) => {
    e.preventDefault();
    setAlert(null);

    try {
      const res = await fetch(`${API_BASE}/users`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          firstName: form.firstName.trim(),
          lastName: form.lastName.trim(),
          age: Number(form.age),
          position: form.position.trim(),
          email: form.email.trim() || undefined,
        }),
      });

      if (res.status === 401) {
        onUnauthorized();
        return;
      }

      const result = await res.json();
      if (!res.ok) throw new Error(result.error || 'დამატება ვერ შესრულდა');

      const created = result.data || result;
      setUsers((prev) => [created, ...prev]);
      setForm({ firstName: '', lastName: '', age: '', position: '', email: '' });
      setShowForm(false);
      setAlert({ type: 'success', text: 'მომხმარებელი დაემატა (POST)!' });
    } catch (err) {
      setAlert({ type: 'error', text: err.message });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('ნამდვილად გსურთ მომხმარებლის წაშლა?')) return;

    try {
      const res = await fetch(`${API_BASE}/users/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.status === 401) {
        onUnauthorized();
        return;
      }
      if (!res.ok) throw new Error('წაშლა ვერ შესრულდა');

      setUsers((prev) => prev.filter((u) => (u._id || u.id) !== id));
      setAlert({ type: 'info', text: 'მომხმარებელი წაიშალა (DELETE)!' });
    } catch (err) {
      setAlert({ type: 'error', text: err.message });
    }
  };

  const handleAiGenerate = async (e) => {
    e.preventDefault();
    if (!aiPrompt.trim() || aiLoading) return;
    setAiLoading(true);
    setAiResult(null);

    try {
      const res = await fetch(`${API_BASE}/ai/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ prompt: aiPrompt.trim() }),
      });

      if (res.status === 401) {
        onUnauthorized();
        return;
      }

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'AI გენერაცია ვერ მოხერხდა');

      setAiResult({ type: 'success', text: data.text });
    } catch (err) {
      setAiResult({ type: 'error', text: err.message });
    } finally {
      setAiLoading(false);
    }
  };

  if (!token) {
    return (
      <section className="card">
        <h2>საჭიროა ავტორიზაცია</h2>
        <p>მომხმარებელთა სიის სანახავად და სამართავად გაიარეთ ავტორიზაცია ან რეგისტრაცია.</p>
        <button type="button" className="btn-primary" onClick={onGoAuth}>
          ავტორიზაცია / რეგისტრაცია
        </button>
      </section>
    );
  }

  const filtered = users.filter((u) => {
    const q = search.toLowerCase().trim();
    if (!q) return true;
    return (
      (u.firstName && u.firstName.toLowerCase().includes(q)) ||
      (u.lastName && u.lastName.toLowerCase().includes(q)) ||
      (u.position && u.position.toLowerCase().includes(q)) ||
      (u.email && u.email.toLowerCase().includes(q))
    );
  });

  return (
    <section className="card">
      <div className="section-top">
        <h2>მომხმარებელთა სია (JWT დაცული API)</h2>
        <button type="button" className="btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? '✕ დახურვა' : '+ მომხმარებლის დამატება'}
        </button>
      </div>

      {alert && <div className={`alert ${alert.type}`}>{alert.text}</div>}

      {showForm && (
        <form onSubmit={handleAdd} className="sub-form">
          <div className="form-grid">
            <input
              type="text"
              placeholder="სახელი *"
              value={form.firstName}
              onChange={(e) => setForm({ ...form, firstName: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="გვარი *"
              value={form.lastName}
              onChange={(e) => setForm({ ...form, lastName: e.target.value })}
              required
            />
            <input
              type="number"
              placeholder="ასაკი *"
              min="0"
              value={form.age}
              onChange={(e) => setForm({ ...form, age: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="პოზიცია *"
              value={form.position}
              onChange={(e) => setForm({ ...form, position: e.target.value })}
              required
            />
            <input
              type="email"
              placeholder="ელ-ფოსტა"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>
          <button type="submit" className="btn-primary">დამატება (POST)</button>
        </form>
      )}

      <input
        type="text"
        className="search-input"
        placeholder="ძებნა სახელით, გვარით, პოზიციით ან მეილით..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading ? (
        <p className="muted">იტვირთება...</p>
      ) : filtered.length === 0 ? (
        <p className="muted">მომხმარებელი ვერ მოიძებნა.</p>
      ) : (
        <div className="users-grid">
          {filtered.map((u) => {
            const id = u._id || u.id;
            return (
              <div key={id} className="user-card">
                <h3>{u.firstName} {u.lastName}</h3>
                <p><strong>პოზიცია:</strong> {u.position}</p>
                <p><strong>ასაკი:</strong> {u.age}</p>
                {u.email && <p><strong>ელ-ფოსტა:</strong> {u.email}</p>}
                <button type="button" className="btn-danger" onClick={() => handleDelete(id)}>
                  წაშლა (DELETE)
                </button>
              </div>
            );
          })}
        </div>
      )}

      <div className="sub-form" style={{ marginTop: '24px' }}>
        <h3>✨ Gemini AI ასისტენტი</h3>
        <form onSubmit={handleAiGenerate} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '10px' }}>
          <input
            type="text"
            style={{ flex: 1, minWidth: '220px' }}
            placeholder="შეიყვანეთ პოზიცია ან თემა აღწერისთვის..."
            value={aiPrompt}
            onChange={(e) => setAiPrompt(e.target.value)}
            disabled={aiLoading}
            required
          />
          <button type="submit" className="btn-primary" disabled={aiLoading || !aiPrompt.trim()}>
            {aiLoading ? 'AI ამუშავებს...' : 'AI გენერაცია (Gemini)'}
          </button>
        </form>
        {aiResult && <div className={`alert ${aiResult.type}`}>{aiResult.text}</div>}
      </div>
    </section>
  );
}
