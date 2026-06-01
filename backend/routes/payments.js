const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/paymentController');
const { authenticate, requireAdmin } = require('../middleware/auth');
const { handleUpload, uploadPayment } = require('../middleware/upload');

router.post('/upload', authenticate, handleUpload(uploadPayment), ctrl.uploadProof);
router.get('/', authenticate, requireAdmin, ctrl.getAll);
router.post('/:id/verify', authenticate, requireAdmin, ctrl.verify);
router.post('/:id/reject', authenticate, requireAdmin, ctrl.reject);

module.exports = router;
