import React, { useState } from 'react';

function Register() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch('http://localhost:5000/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ username, password })
    });
    const data = await res.json();
    setMsg(data.message || data.error);
  };

  return (
    <div style={boxStyle}>
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Username:</label><br />
          <input value={username} onChange={e => setUsername(e.target.value)} required />
        </div>
        <div style={{ marginTop: '10px' }}>
          <label>Password:</label><br />
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
        </div>
        <button type="submit" style={btnStyle}>Register</button>
      </form>
      {msg && <p>{msg}</p>}
    </div>
  );
}

const boxStyle = { border: '1px solid #ccc', padding: '20px', borderRadius: '5px' };
const btnStyle = { marginTop: '15px', padding: '8px 16px', cursor: 'pointer' };

export default Register;
