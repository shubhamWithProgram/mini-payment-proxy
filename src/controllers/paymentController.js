const paymentService = require('../services/paymentService');

// Simple input validation
function validatePayment(data) {
  if (!data.amount || !data.currency || !data.idempotencyKey) {
    return 'Amount, currency, and idempotency key are required';
  }
  if (data.amount <= 0) return 'Amount must be positive';
  if (data.currency.length !== 3) return 'Currency must be 3 letters';
  if (data.idempotencyKey.length < 10) return 'Idempotency key too short';
  return null;
}

// Create payment
exports.createPayment = async (req, res, next) => {
  try {
    const error = validatePayment(req.body);
    if (error) {
      return res.status(400).json({ error });
    }

    const result = await paymentService.processPayment(req.body);
    res.status(201).json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
};

// Get payment status
exports.getPaymentStatus = async (req, res, next) => {
  try {
    const { idempotencyKey } = req.query;
    if (!idempotencyKey) {
      return res.status(400).json({ error: 'Idempotency key required' });
    }
    res.json({ message: 'Status endpoint - implementation needed', idempotencyKey });
  } catch (err) {
    next(err);
  }
};
