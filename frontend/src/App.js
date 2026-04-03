import React, { useState, useEffect } from 'react';
import { healthCheck, getAllUsers, createUser, deleteUser } from './apiService';
import './App.css';

function App() {
  const [health, setHealth] = useState('');
  const [users, setUsers] = useState([]);
  const [newUser, setNewUser] = useState({ name: '', email: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    checkHealth();
    fetchUsers();
  }, []);

  const checkHealth = async () => {
    try {
      const response = await healthCheck();
      setHealth(response.data);
    } catch (err) {
      setHealth('Backend not available');
      console.error('Health check failed:', err);
    }
  };

  const fetchUsers = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await getAllUsers();
      setUsers(response.data);
    } catch (err) {
      setError('Failed to fetch users');
      console.error('Error fetching users:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    if (!newUser.name || !newUser.email) {
      setError('Please fill in all fields');
      return;
    }
    
    try {
      await createUser(newUser);
      setNewUser({ name: '', email: '' });
      setError('');
      fetchUsers();
    } catch (err) {
      setError('Failed to create user');
      console.error('Error creating user:', err);
    }
  };

  const handleDeleteUser = async (id) => {
    try {
      await deleteUser(id);
      fetchUsers();
    } catch (err) {
      setError('Failed to delete user');
      console.error('Error deleting user:', err);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Full Stack Deployment Demo</h1>
        <p className="health-status">Backend Status: <strong>{health}</strong></p>
      </header>

      <main className="App-main">
        <section className="user-form">
          <h2>Add New User</h2>
          <form onSubmit={handleCreateUser}>
            <input
              type="text"
              placeholder="Name"
              value={newUser.name}
              onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
            />
            <input
              type="email"
              placeholder="Email"
              value={newUser.email}
              onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
            />
            <button type="submit">Add User</button>
          </form>
          {error && <p className="error">{error}</p>}
        </section>

        <section className="users-list">
          <h2>Users List</h2>
          {loading ? (
            <p>Loading...</p>
          ) : (
            <div className="users-grid">
              {users.map((user) => (
                <div key={user.id} className="user-card">
                  <h3>{user.name}</h3>
                  <p>{user.email}</p>
                  <button 
                    onClick={() => handleDeleteUser(user.id)}
                    className="delete-btn"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
