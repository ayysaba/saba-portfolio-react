import React, { useState } from 'react';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export default function AuthPage({ token, user, onAuthSuccess, onLogout, onGoUsers }) {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setAlert(null);

    const endpoint = mode === 'login' ? `${API_BASE}/auth/login` : `${API_BASE}/auth/register`;
    const body = mode === 'login' ? { email, password } : { name, email, password };

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'ოპერაცია ვერ შესრულდა');
      }

      onAuthSuccess(data.token, data.user);
    } catch (err) {
      setAlert({ type: 'error', text: err.message || 'სერვერთან დაკავშირების შეცდომა' });
    } finally {
      setLoading(false);
    }
  };

  if (token && user) {
    return (
      <section className="card">
        <h2>თქვენ უკვე ავტორიზებული ხართ</h2>
        <p>
          მომხმარებელი: <strong>{user.name}</strong> ({user.email})
        </p>
        <div className="actions-row">
          <button type="button" className="btn-primary" onClick={onGoUsers}>
            მომხმარებლების გვერდზე გადასვლა
          </button>
          <button type="button" className="btn-secondary" onClick={onLogout}>
            სისტემიდან გასვლა
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="card">
      <h2>ავტორიზაცია და რეგისტრაცია</h2>
      <p className="muted">
        დაცული API რესურსების სანახავად გაიარეთ ავტორიზაცია ან შექმენით ახალი ანგარიში.
      </p>

      <div className="tabs">
        <button
          type="button"
          className={mode === 'login' ? 'tab active' : 'tab'}
          onClick={() => { setMode('login'); setAlert(null); }}
        >
          შესვლა (Login)
        </button>
        <button
          type="button"
          className={mode === 'register' ? 'tab active' : 'tab'}
          onClick={() => { setMode('register'); setAlert(null); }}
        >
          რეგისტრაცია (Register)
        </button>
      </div>

      {alert && <div className={`alert ${alert.type}`}>{alert.text}</div>}

      <form onSubmit={handleSubmit} className="form-stack">
        {mode === 'register' && (
          <label>
            სახელი *
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="მაგ: საბა მჭედლიშვილი"
              required
            />
          </label>
        )}

        <label>
          ელ-ფოსტა *
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="example@mail.com"
            required
          />
        </label>

        <label>
          პაროლი {mode === 'register' ? '(მინ. 6 სიმბოლო)' : ''} *
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="შეიყვანეთ პაროლი"
            minLength={mode === 'register' ? 6 : undefined}
            required
          />
        </label>

        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? 'იტვირთება...' : mode === 'login' ? 'შესვლა' : 'რეგისტრაცია'}
        </button>
      </form>
    </section>
  );
}
