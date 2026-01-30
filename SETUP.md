# Setup Instructions

## Quick Start Guide

### Step 1: Start MongoDB

**Windows:**
```bash
mongod
```

**macOS/Linux:**
```bash
# If installed via Homebrew
brew services start mongodb-community
```

**Using MongoDB Atlas (Cloud):**
Skip this and update MONGO_URI in backend/.env with your connection string.

### Step 2: Start Backend

```bash
cd backend
npm install
npm run dev
```

Backend should be running on `http://localhost:5000`

### Step 3: Start Frontend (New Terminal)

```bash
cd frontend
npm install
npm start
```

Frontend should open on `http://localhost:3000`

## Testing the Application

1. **Register a New User**
   - Go to Register page
   - Fill in name, email, password
   - Choose role (admin or member)
   - Submit

2. **Login**
   - Use your registered credentials
   - Get redirected to dashboard

3. **Browse Books**
   - Click "Books" in navbar
   - Search by title or author
   - Borrow available books

4. **View Loans**
   - Click "My Loans"
   - See borrowed books and due dates
   - Return books when done

5. **Admin Functions** (if admin user)
   - Click "Admin" in navbar
   - Add new books
   - View all loans in system
   - Delete books

## Environment Variables

### Backend (.env)
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/library_db
JWT_SECRET=supersecretkeychange_update_in_production
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:3000
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
```

## Troubleshooting

### Backend Issues

**Port 5000 already in use:**
```bash
# Find and kill process
lsof -i :5000
kill -9 <PID>
# Or change PORT in .env
```

**Cannot connect to MongoDB:**
- Make sure mongod is running
- Check MONGO_URI is correct
- Try connecting with mongosh locally first

**CORS errors:**
- Make sure CLIENT_URL in backend/.env matches your frontend URL
- Default is http://localhost:3000

### Frontend Issues

**Blank page or API errors:**
- Check if backend is running on port 5000
- Check .env file has correct API_URL
- Open browser console for error messages

**Axios 404 errors:**
- Verify backend routes exist
- Check request URL in Network tab
- Make sure token is being sent in Authorization header

## Database Setup

### Create Test Data

```bash
# Connect to MongoDB
mongosh

# Switch to library_db
use library_db

# Insert test books
db.books.insertMany([
  {
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    isbn: "978-0743273565",
    category: "Fiction",
    totalCopies: 5,
    availableCopies: 5
  },
  {
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    isbn: "978-0061120084",
    category: "Fiction",
    totalCopies: 3,
    availableCopies: 3
  }
])

# View books
db.books.find()
```

## Production Deployment

### Deploy Backend to Heroku

```bash
cd backend
heroku create your-app-name
heroku config:set MONGO_URI=your_atlas_uri
git push heroku main
```

### Deploy Frontend to Netlify

```bash
cd frontend
npm run build
# Drag & drop build/ folder to Netlify
```

## Support

If you encounter issues:
1. Check the browser console (F12)
2. Check terminal output for backend errors
3. Verify MongoDB is running
4. Ensure ports 3000 and 5000 are available

Happy coding! 📚
