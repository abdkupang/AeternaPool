const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/tableController');
const { authenticate, requireAdmin } = require('../middleware/auth');
const { handleUpload, uploadTable } = require('../middleware/upload');

router.get('/', ctrl.getAll);
router.get('/availability', ctrl.getAvailability);
router.get('/:id', ctrl.getById);
router.post('/', authenticate, requireAdmin, handleUpload(uploadTable), ctrl.create);
router.put('/:id', authenticate, requireAdmin, handleUpload(uploadTable), ctrl.update);
router.delete('/:id', authenticate, requireAdmin, ctrl.remove);

module.exports = router;
