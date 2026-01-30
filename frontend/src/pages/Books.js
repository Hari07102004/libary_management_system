import React, { useState, useEffect } from 'react';
import { bookAPI, loanAPI } from '../services/api';

function Books({ user }) {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = async (query = '') => {
    setLoading(true);
    try {
      const { data } = await bookAPI.getBooks({ search: query });
      setBooks(data);
    } catch (err) {
      setMessage('Error loading books');
    }
    setLoading(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    loadBooks(search);
  };

  const handleBorrow = async (bookId) => {
    if (!user) {
      setMessage('Please login to borrow books');
      return;
    }
    try {
      await loanAPI.borrowBook({ bookId, days: 14 });
      setMessage('✓ Book borrowed successfully!');
      loadBooks(search);
    } catch (err) {
      setMessage('Error borrowing book');
    }
  };

  return (
    <div className="container">
      <h2 style={{ marginBottom: '20px' }}>📚 All Books</h2>
      {message && <div className="alert alert-info">{message}</div>}

      <form onSubmit={handleSearch} className="search-bar">
        <input
          type="text"
          placeholder="Search by title or author..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit" className="btn-primary">Search</button>
      </form>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="grid">
          {books.map((book) => (
            <div key={book._id} className="book-card">
              <h3>{book.title}</h3>
              <div className="author">{book.author}</div>
              {book.category && <p><strong>Category:</strong> {book.category}</p>}
              <div className="availability">
                <span>
                  {book.availableCopies > 0 ? (
                    <span className="badge badge-success">
                      {book.availableCopies} Available
                    </span>
                  ) : (
                    <span className="badge badge-danger">
                      Not Available
                    </span>
                  )}
                </span>
              </div>
              {user && book.availableCopies > 0 && (
                <button
                  className="btn-primary"
                  onClick={() => handleBorrow(book._id)}
                  style={{ width: '100%' }}
                >
                  Borrow Book
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Books;
