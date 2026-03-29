import React, { useState } from 'react';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';

function App() {
  const [page, setPage] = useState('login'); // 'login', 'register', 'dashboard'

  if (page === 'dashboard') {
    return <Dashboard onLogout={() => setPage('login')} />;
  }

  return (
    <div style={{ maxWidth: '400px', margin: '60px auto', padding: '20px' }}>
      <h1 style={{ textAlign: 'center' }}>Creature Collector</h1>

      {page === 'login' ? (
        <>
          <Login onLogin={() => setPage('dashboard')} />
          <p style={{ textAlign: 'center', marginTop: '10px' }}>
            No account?{' '}
            <button onClick={() => setPage('register')} style={linkStyle}>
              Register here
            </button>
          </p>
        </>
      ) : (
        <>
          <Register />
          <p style={{ textAlign: 'center', marginTop: '10px' }}>
            Already have an account?{' '}
            <button onClick={() => setPage('login')} style={linkStyle}>
              Log in
            </button>
          </p>
        </>
      )}
    </div>
  );
}

const linkStyle = {
  background: 'none',
  border: 'none',
  color: 'blue',
  cursor: 'pointer',
  textDecoration: 'underline',
  fontSize: '14px'
};

export default App;
