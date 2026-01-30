import React from 'react';
import { useNavigate } from 'react-router-dom';

function Dashboard({ user }) {
  const navigate = useNavigate();

  return (
    <div className="container">
      <div className="hero">
        <h2>Welcome to Library Management System 📚</h2>
        <p>Manage your library and book collections efficiently</p>
        <button className="btn-primary" onClick={() => navigate('/books')}>
          Browse Books
        </button>
      </div>

      <div className="grid">
        <div className="card">
          <h3>📖 Browse Books</h3>
          <p>Explore our collection of books and find your next great read.</p>
          <button className="btn-primary" onClick={() => navigate('/books')}>
            View Books
          </button>
        </div>
        <div className="card">
          <h3>📋 My Loans</h3>
          <p>Check your borrowed books and return dates.</p>
          <button className="btn-primary" onClick={() => navigate('/my-loans')}>
            View Loans
          </button>
        </div>
        {user?.role === 'admin' && (
          <div className="card">
            <h3>⚙️ Admin Panel</h3>
            <p>Manage books, users, and system settings.</p>
            <button className="btn-primary" onClick={() => navigate('/admin')}>
              Go to Admin
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
