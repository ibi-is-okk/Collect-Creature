import React, { useState, useEffect } from 'react';

function Dashboard({ onLogout }) {
  const [creatures, setCreatures] = useState([]);
  const [name, setName] = useState('');
  const [power, setPower] = useState('');

  // Load creatures when page opens
  useEffect(() => {
    fetch('http://localhost:5000/creatures', { credentials: 'include' })
      .then(res => res.json())
      .then(data => setCreatures(data));
  }, []);

  const addCreature = async (e) => {
    e.preventDefault();
    const res = await fetch('http://localhost:5000/creatures', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ name, power })
    });
    const newCreature = await res.json();
    if (newCreature._id) {
      setCreatures([...creatures, newCreature]);
      setName('');
      setPower('');
    }
  };

  const deleteCreature = async (id) => {
    await fetch(`http://localhost:5000/creatures/${id}`, {
      method: 'DELETE',
      credentials: 'include'
    });
    setCreatures(creatures.filter(c => c._id !== id));
  };

  const handleLogout = async () => {
    await fetch('http://localhost:5000/auth/logout', {
      method: 'POST',
      credentials: 'include'
    });
    onLogout();
  };

  return (
    <div style={{ maxWidth: '500px', margin: '40px auto', padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>My Creatures</h2>
        <button onClick={handleLogout}>Logout</button>
      </div>

      <hr />

      {/* Add creature form */}
      <h3>Add a Creature</h3>
      <form onSubmit={addCreature}>
        <input
          placeholder="Name"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />
        {' '}
        <input
          placeholder="Power"
          value={power}
          onChange={e => setPower(e.target.value)}
        />
        {' '}
        <button type="submit">Add</button>
      </form>

      <hr />

      {/* Creature list */}
      <h3>Creature List</h3>
      {creatures.length === 0 ? (
        <p>No creatures yet. Add one above!</p>
      ) : (
        <ul>
          {creatures.map(c => (
            <li key={c._id} style={{ marginBottom: '8px' }}>
              {c.name} - {c.power || 'No power'}
              {' '}
              <button onClick={() => deleteCreature(c._id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Dashboard;
