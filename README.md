# Library Management System - Full Stack

A modern web-based library management system with React frontend and Node.js/Express backend.

## Features

✅ User Authentication (Register/Login)
✅ Role-based Access Control (Admin/Member)
✅ Browse and Search Books
✅ Borrow and Return Books
✅ Track Loan History
✅ Admin Dashboard to Manage Books
✅ Real-time Availability Tracking
✅ Responsive Design

## Project Structure

```
library-management-app/
├── backend/                 # Node.js/Express API
│   ├── src/
│   │   ├── models/         # MongoDB schemas
│   │   ├── controllers/    # Route handlers
│   │   ├── routes/         # API routes
│   │   └── middleware/     # Auth & validation
│   ├── .env                # Environment variables
│   ├── server.js           # Entry point
│   └── package.json
│
└── frontend/               # React Application
    ├── src/
    │   ├── pages/          # Page components
    │   ├── components/     # Reusable components
    │   ├── services/       # API calls
    │   ├── App.js
    │   └── index.css
    ├── public/
    │   └── index.html
    ├── .env                # Frontend config
    └── package.json
```

## Installation & Setup

### Prerequisites
- Node.js v14+
- MongoDB (local or Atlas)

### 1. Backend Setup

```bash
cd backend
npm install

# Configure .env
# PORT=5000
# MONGO_URI=mongodb://127.0.0.1:27017/library_db
# JWT_SECRET=your_secret
# CLIENT_URL=http://localhost:3000

npm run dev  # Starts on port 5000
```

### 2. Frontend Setup

```bash
cd frontend
npm install

# .env is already configured for localhost:5000

npm start   # Starts on port 3000
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Books
- `GET /api/books` - Get all books (with search)
- `GET /api/books/:id` - Get single book
- `POST /api/books` - Create book (Admin)
- `PUT /api/books/:id` - Update book (Admin)
- `DELETE /api/books/:id` - Delete book (Admin)

### Loans
- `POST /api/loans/borrow` - Borrow a book
- `POST /api/loans/return` - Return a book
- `GET /api/loans/me` - Get my loans
- `GET /api/loans` - Get all loans (Admin)

## Demo Credentials

### Admin
- Email: admin@example.com
- Password: admin123
- Role: admin

### Member
- Email: member@example.com
- Password: member123
- Role: member

## Technologies Used

### Backend
- Node.js & Express
- MongoDB & Mongoose
- JWT Authentication
- bcryptjs (Password hashing)

### Frontend
- React 18
- React Router 6
- Axios (HTTP client)
- CSS3 (Responsive Design)

## Deployment

### Backend (Heroku/Railway)
```bash
cd backend
git push heroku main
```

### Frontend (Netlify/Vercel)
```bash
cd frontend
npm run build
# Deploy build/ folder
```

## Future Enhancements

- 🔔 Email notifications
- 💰 Late fee calculation
- 📅 Book reservations
- ⭐ Book ratings & reviews
- 📊 Admin analytics dashboard
- 🔐 Advanced security features

## License

MIT

---

**Built with ❤️ - Happy Reading! 📚**
