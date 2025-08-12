const gatewayService = require('./gatewayService');
const llmService = require('./llmService');
const idempotencyService = require('./idempotencyService');
const sanitizeTransaction = require('../utils/sanitizer');

/**
 * Simple payment processing service
 */
async function processPayment(data) {
  const { idempotencyKey } = data;
  
  // Check cache
  const cached = idempotencyService.get(idempotencyKey);
  if (cached) return cached;

  // Validate input
  if (!data.amount || !data.currency || !idempotencyKey) {
    throw new Error('Amount, currency, and idempotency key are required');
  }

  // Process payment
  const gatewayResponse = await gatewayService.createPayment(data, idempotencyKey);
  
  // Get risk assessment
  const sanitized = sanitizeTransaction({
    paymentId: gatewayResponse?.id,
    ...data
  });
  
  const risk = await llmService.riskSummary(sanitized);

  // Prepare result
  const result = { 
    gateway: gatewayResponse, 
    risk,
    timestamp: new Date().toISOString()
  };

  // Cache result
  idempotencyService.set(idempotencyKey, result);
  
  return result;
}

module.exports = { processPayment };
