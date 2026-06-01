const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/bookingController');
const { authenticate, requireAdmin } = require('../middleware/auth');

router.get('/my', authenticate, ctrl.getMyBookings);
router.post('/', authenticate, ctrl.create);
router.get('/:id', authenticate, ctrl.getById);
router.post('/:id/cancel', authenticate, ctrl.cancel);

// Admin
router.get('/', authenticate, requireAdmin, ctrl.getAll);
router.post('/:id/confirm', authenticate, requireAdmin, ctrl.confirm);

module.exports = router;
