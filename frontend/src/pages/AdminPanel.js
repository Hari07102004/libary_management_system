import React, { useState, useEffect } from 'react';
import { bookAPI, loanAPI } from '../services/api';

function AdminPanel() {
  const [books, setBooks] = useState([]);
  const [loans, setLoans] = useState([]);
  const [activeTab, setActiveTab] = useState('books');
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    isbn: '',
    category: '',
    description: '',
    totalCopies: 1
  });
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadBooks();
    loadLoans();
  }, []);

  const loadBooks = async () => {
    try {
      const { data } = await bookAPI.getBooks({});
      setBooks(data);
    } catch (err) {
      setMessage('Error loading books');
    }
  };

  const loadLoans = async () => {
    try {
      const { data } = await loanAPI.getAllLoans();
      setLoans(data);
    } catch (err) {
      setMessage('Error loading loans');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddBook = async (e) => {
    e.preventDefault();
    try {
      await bookAPI.createBook(formData);
      setMessage('✓ Book added successfully!');
      setFormData({ title: '', author: '', isbn: '', category: '', description: '', totalCopies: 1 });
      loadBooks();
    } catch (err) {
      setMessage('Error adding book');
    }
  };

  const handleDeleteBook = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await bookAPI.deleteBook(id);
        setMessage('✓ Book deleted!');
        loadBooks();
      } catch (err) {
        setMessage('Error deleting book');
      }
    }
  };

  return (
    <div className="container">
      <h2 style={{ marginBottom: '20px' }}>⚙️ Admin Panel</h2>
      {message && <div className="alert alert-info">{message}</div>}

      <div style={{ marginBottom: '20px', borderBottom: '2px solid #e5e7eb' }}>
        <button
          className={activeTab === 'books' ? 'btn-primary' : 'btn-secondary'}
          onClick={() => setActiveTab('books')}
          style={{ marginRight: '10px' }}
        >
          Manage Books
        </button>
        <button
          className={activeTab === 'loans' ? 'btn-primary' : 'btn-secondary'}
          onClick={() => setActiveTab('loans')}
        >
          View Loans
        </button>
      </div>

      {activeTab === 'books' && (
        <div>
          <div className="card" style={{ marginBottom: '30px' }}>
            <h3>Add New Book</h3>
            <form onSubmit={handleAddBook}>
              <input
                type="text"
                name="title"
                placeholder="Title"
                value={formData.title}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="author"
                placeholder="Author"
                value={formData.author}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="isbn"
                placeholder="ISBN"
                value={formData.isbn}
                onChange={handleChange}
              />
              <input
                type="text"
                name="category"
                placeholder="Category"
                value={formData.category}
                onChange={handleChange}
              />
              <textarea
                name="description"
                placeholder="Description"
                value={formData.description}
                onChange={handleChange}
              />
              <input
                type="number"
                name="totalCopies"
                placeholder="Total Copies"
                value={formData.totalCopies}
                onChange={handleChange}
                min="1"
                required
              />
              <button type="submit" className="btn-primary" style={{ width: '100%' }}>
                Add Book
              </button>
            </form>
          </div>

          <h3>All Books</h3>
          <table className="table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Author</th>
                <th>Total</th>
                <th>Available</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {books.map((book) => (
                <tr key={book._id}>
                  <td>{book.title}</td>
                  <td>{book.author}</td>
                  <td>{book.totalCopies}</td>
                  <td>{book.availableCopies}</td>
                  <td>
                    <button
                      className="btn-danger"
                      onClick={() => handleDeleteBook(book._id)}
                      style={{ padding: '5px 10px' }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'loans' && (
        <div>
          <h3>All Loans</h3>
          <table className="table">
            <thead>
              <tr>
                <th>Member</th>
                <th>Book</th>
                <th>Borrowed</th>
                <th>Due Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {loans.map((loan) => (
                <tr key={loan._id}>
                  <td>{loan.user.name}</td>
                  <td>{loan.book.title}</td>
                  <td>{new Date(loan.borrowedAt).toLocaleDateString()}</td>
                  <td>{new Date(loan.dueDate).toLocaleDateString()}</td>
                  <td>
                    <span className={`badge ${loan.status === 'borrowed' ? 'badge-warning' : 'badge-success'}`}>
                      {loan.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default AdminPanel;
