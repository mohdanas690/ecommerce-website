const router = require('express').Router();
const c = require('../controllers/user.controller');
const { protect, restrictTo } = require('../middlewares/auth.middleware');

router.use(protect, restrictTo('admin'));

router.get('/', c.getUsers);
router.put('/:id/toggle', c.toggleUser);
router.delete('/:id', c.deleteUser);

module.exports = router;
