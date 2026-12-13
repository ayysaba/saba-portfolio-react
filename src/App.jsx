import React, { useState, useEffect } from 'react';
import AuthPage from './pages/AuthPage';
import UsersPage from './pages/UsersPage';

function getStoredUser() {
  try {
    const raw = localStorage.getItem('portfolio-auth-user');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export default function App() {
  const [token, setToken] = useState(() => localStorage.getItem('portfolio-auth-token') || '');
  const [user, setUser] = useState(() => getStoredUser());
  const [page, setPage] = useState(() => (window.location.hash === '#/auth' || !localStorage.getItem('portfolio-auth-token') ? 'auth' : 'users'));

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#/auth') setPage('auth');
      else if (window.location.hash === '#/users') setPage('users');
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (target) => {
    setPage(target);
    window.location.hash = `#/${target}`;
  };

  const handleAuthSuccess = (newToken, newUser) => {
    localStorage.setItem('portfolio-auth-token', newToken);
    localStorage.setItem('portfolio-auth-user', JSON.stringify(newUser));
    setToken(newToken);
    setUser(newUser);
    navigate('users');
  };

  const handleLogout = () => {
    localStorage.removeItem('portfolio-auth-token');
    localStorage.removeItem('portfolio-auth-user');
    setToken('');
    setUser(null);
    navigate('auth');
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div>
          <h1>საბა მჭედლიშვილი — React პორტფოლიო</h1>
          <p className="subtitle">JWT ავტორიზაცია და დაცული Express API</p>
        </div>
        <nav className="app-nav">
          <button
            type="button"
            className={page === 'users' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => navigate('users')}
          >
            მომხმარებლები (API)
          </button>
          <button
            type="button"
            className={page === 'auth' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => navigate('auth')}
          >
            ავტორიზაცია / რეგისტრაცია
          </button>
          {token && (
            <button type="button" className="nav-btn logout" onClick={handleLogout}>
              გასვლა ({user?.name || user?.email})
            </button>
          )}
        </nav>
      </header>

      <main className="app-main">
        {page === 'auth' ? (
          <AuthPage
            token={token}
            user={user}
            onAuthSuccess={handleAuthSuccess}
            onLogout={handleLogout}
            onGoUsers={() => navigate('users')}
          />
        ) : (
          <UsersPage
            token={token}
            onUnauthorized={handleLogout}
            onGoAuth={() => navigate('auth')}
          />
        )}
      </main>
    </div>
  );
}
