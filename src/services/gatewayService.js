const axios = require('axios');
const retry = require('../utils/retryUtil');
const qs = require('qs');

/**
 * Simple payment gateway service
 */
async function createPayment(payload, idempotencyKey) {
  const gatewayUrl = process.env.GATEWAY_URL || 'https://httpbin.org/post';
  const isStripe = gatewayUrl.includes('stripe.com');
  
  return retry(async () => {
    const headers = {
      'Idempotency-Key': idempotencyKey || '',
      'Content-Type': isStripe ? 'application/x-www-form-urlencoded' : 'application/json'
    };

    if (process.env.GATEWAY_API_KEY) {
      headers.Authorization = `Bearer ${process.env.GATEWAY_API_KEY}`;
    }

    const requestBody = isStripe ? qs.stringify({
      amount: payload.amount,
      currency: payload.currency,
      "automatic_payment_methods[enabled]": true
    }) : payload;

    const response = await axios.post(gatewayUrl, requestBody, {
      headers,
      timeout: 30000
    });

    return response.data;
  });
}

module.exports = { createPayment };
