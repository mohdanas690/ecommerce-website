const router = require('express').Router();
const c = require('../controllers/product.controller');
const { protect, restrictTo } = require('../middlewares/auth.middleware');
const validate = require('../middlewares/validate.middleware');
const { productRules } = require('../validators/product.validator');

// Public routes — static before dynamic
router.get('/stats', protect, restrictTo('admin'), c.getStats);
router.get('/', c.getProducts);
router.get('/:id', c.getProduct);

// Admin only
router.post('/', protect, restrictTo('admin'), productRules, validate, c.createProduct);
router.put('/:id', protect, restrictTo('admin'), productRules, validate, c.updateProduct);
router.delete('/:id', protect, restrictTo('admin'), c.deleteProduct);

module.exports = router;
