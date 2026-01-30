import React, { useState, useEffect } from 'react';
import { loanAPI } from '../services/api';

function MyLoans({ user }) {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadLoans();
  }, []);

  const loadLoans = async () => {
    try {
      const { data } = await loanAPI.getMyLoans();
      setLoans(data);
    } catch (err) {
      setMessage('Error loading loans');
    }
    setLoading(false);
  };

  const handleReturn = async (loanId) => {
    try {
      await loanAPI.returnBook({ loanId });
      setMessage('✓ Book returned successfully!');
      loadLoans();
    } catch (err) {
      setMessage('Error returning book');
    }
  };

  const formatDate = (date) => new Date(date).toLocaleDateString();

  return (
    <div className="container">
      <h2 style={{ marginBottom: '20px' }}>📋 My Loans</h2>
      {message && <div className="alert alert-info">{message}</div>}

      {loading ? (
        <p>Loading...</p>
      ) : loans.length === 0 ? (
        <p style={{ textAlign: 'center' }}>You haven't borrowed any books yet.</p>
      ) : (
        loans.map((loan) => (
          <div key={loan._id} className="loan-item">
            <h3>{loan.book.title}</h3>
            <div className="details">
              <div className="detail">
                <label>Author:</label> {loan.book.author}
              </div>
              <div className="detail">
                <label>Borrowed:</label> {formatDate(loan.borrowedAt)}
              </div>
              <div className="detail">
                <label>Due Date:</label> {formatDate(loan.dueDate)}
              </div>
              <div className="detail">
                <label>Status:</label>
                <span className={`badge ${loan.status === 'borrowed' ? 'badge-warning' : 'badge-success'}`}>
                  {loan.status}
                </span>
              </div>
            </div>
            {loan.status === 'borrowed' && (
              <button
                className="btn-success"
                onClick={() => handleReturn(loan._id)}
              >
                Return Book
              </button>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default MyLoans;
