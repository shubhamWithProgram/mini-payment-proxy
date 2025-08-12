const router = require('express').Router();
const { handleWebhook, webhookHealth } = require('../controllers/webhookController');
const { asyncHandler } = require('../middlewares/errorHandler');

/**
 * @route   POST /api/v1/webhooks/gateway
 * @desc    Handle incoming webhook from payment gateway
 * @access  Public (but requires valid signature)
 */
router.post('/', asyncHandler(handleWebhook));

/**
 * @route   GET /api/v1/webhooks/gateway/health
 * @desc    Health check for webhook service
 * @access  Public
 */
router.get('/health', webhookHealth);

module.exports = router;
