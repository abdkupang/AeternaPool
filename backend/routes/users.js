const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/userController');
const { authenticate, requireAdmin } = require('../middleware/auth');

router.get('/', authenticate, requireAdmin, ctrl.getAll);
router.post('/:id/toggle', authenticate, requireAdmin, ctrl.toggle);

module.exports = router;
