const router = require('express').Router();
const c = require('../controllers/order.controller');
const { protect, restrictTo } = require('../middlewares/auth.middleware');
const validate = require('../middlewares/validate.middleware');
const { orderRules } = require('../validators/order.validator');

// All order routes require auth
router.use(protect);

// Static routes BEFORE /:id to avoid conflicts
router.get('/my', c.getMyOrders);
router.get('/stats', restrictTo('admin'), c.getOrderStats);
router.get('/', restrictTo('admin'), c.getAllOrders);

router.post('/', orderRules, validate, c.createOrder);
router.get('/:id', c.getOrder);
router.put('/:id/cancel', c.cancelOrder);
router.put('/:id/status', restrictTo('admin'), c.updateOrderStatus);

module.exports = router;
