const Loan = require('../models/Loan');
const Book = require('../models/Book');

exports.borrowBook = async (req, res) => {
  try {
    const userId = req.user._id;
    const { bookId, days = 14 } = req.body;

    const book = await Book.findById(bookId);
    if (!book) return res.status(404).json({ message: 'Book not found' });
    if (book.availableCopies <= 0)
      return res.status(400).json({ message: 'No copies available' });

    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + days);

    const loan = await Loan.create({ user: userId, book: bookId, dueDate });
    book.availableCopies -= 1;
    await book.save();

    res.status(201).json(loan);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.returnBook = async (req, res) => {
  try {
    const { loanId } = req.body;
    const loan = await Loan.findById(loanId).populate('book');

    if (!loan) return res.status(404).json({ message: 'Loan not found' });

    loan.status = 'returned';
    loan.returnedAt = new Date();
    await loan.save();

    const book = await Book.findById(loan.book._id);
    book.availableCopies += 1;
    await book.save();

    res.json(loan);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.myLoans = async (req, res) => {
  try {
    const loans = await Loan.find({ user: req.user._id })
      .populate('book', 'title author isbn category')
      .sort({ createdAt: -1 });
    res.json(loans);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.allLoans = async (req, res) => {
  try {
    const loans = await Loan.find()
      .populate('user', 'name email')
      .populate('book', 'title author')
      .sort({ createdAt: -1 });
    res.json(loans);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
