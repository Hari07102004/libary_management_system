import React from 'react';
import { Link } from 'react-router-dom';

function Navbar({ user, onLogout }) {
  return (
    <nav>
      <div className="container">
        <h1>📚 Library System</h1>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/books">Books</Link></li>
          {user && <li><Link to="/my-loans">My Loans</Link></li>}
          {user?.role === 'admin' && <li><Link to="/admin">Admin</Link></li>}
          {!user ? (
            <>
              <li><Link to="/login">Login</Link></li>
              <li><Link to="/register">Register</Link></li>
            </>
          ) : (
            <>
              <li style={{ color: '#90ee90' }}>👤 {user.name}</li>
              <li><button onClick={onLogout} className="btn-secondary" style={{ padding: '5px 10px' }}>Logout</button></li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
