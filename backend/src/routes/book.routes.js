const router = require('express').Router();
const bookCtrl = require('../controllers/book.controller');
const { protect, authorize } = require('../middleware/auth');

router.get('/', bookCtrl.getBooks);
router.get('/:id', bookCtrl.getBook);
router.post('/', protect, authorize('admin'), bookCtrl.createBook);
router.put('/:id', protect, authorize('admin'), bookCtrl.updateBook);
router.delete('/:id', protect, authorize('admin'), bookCtrl.deleteBook);

module.exports = router;
