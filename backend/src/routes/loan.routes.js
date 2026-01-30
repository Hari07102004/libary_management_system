const router = require('express').Router();
const loanCtrl = require('../controllers/loan.controller');
const { protect, authorize } = require('../middleware/auth');

router.post('/borrow', protect, authorize('member', 'admin'), loanCtrl.borrowBook);
router.post('/return', protect, authorize('member', 'admin'), loanCtrl.returnBook);
router.get('/me', protect, authorize('member', 'admin'), loanCtrl.myLoans);
router.get('/', protect, authorize('admin'), loanCtrl.allLoans);

module.exports = router;
