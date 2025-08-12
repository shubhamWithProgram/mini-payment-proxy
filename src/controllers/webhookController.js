const { hmacSha256 } = require('../utils/cryptoUtil');
const { webhookSecret } = require('../config/env');

/**
 * Validate webhook signature
 * @param {string} signature - Webhook signature from headers
 * @param {string} payload - Raw request body
 * @param {string} secret - Webhook secret
 * @returns {boolean} - Whether signature is valid
 */
const validateWebhookSignature = (signature, payload, secret) => {
  if (!signature || !payload || !secret) {
    return false;
  }
  
  const expectedSignature = hmacSha256(payload, secret);
  return signature === expectedSignature;
};

/**
 * Handle incoming webhook from payment gateway
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
exports.handleWebhook = async (req, res) => {
  try {
    const startTime = Date.now();
    
    // Extract signature from headers
    const signature = req.headers['x-gw-signature'] || req.headers['stripe-signature'];
    
    // Validate webhook signature
    if (!validateWebhookSignature(signature, req.rawBody, webhookSecret)) {
      return res.status(403).json({
        error: 'Invalid signature',
        message: 'Webhook signature verification failed',
        timestamp: new Date().toISOString()
      });
    }
    
    // Parse webhook data
    let webhookData;
    try {
      webhookData = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    } catch (parseError) {
      return res.status(400).json({
        error: 'Invalid webhook payload',
        message: 'Failed to parse webhook data',
        timestamp: new Date().toISOString()
      });
    }
    
    // Process webhook based on type
    const webhookType = webhookData.type || webhookData.event_type || 'unknown';
    
    // Handle different webhook types
    switch (webhookType) {
      case 'payment_intent.succeeded':
      case 'charge.succeeded':
        console.log('Payment succeeded:', webhookData.data?.id);
        break;
        
      case 'payment_intent.payment_failed':
      case 'charge.failed':
        console.warn('Payment failed:', webhookData.data?.id);
        break;
        
      case 'charge.dispute.created':
        console.warn('Dispute created:', webhookData.data?.id);
        break;
        
      default:
        console.log('Unhandled webhook type:', webhookType);
    }
    
    // Return success response
    res.status(200).json({
      success: true,
      message: 'Webhook processed successfully',
      webhookType,
      timestamp: new Date().toISOString()
    });
    
  } catch (error) {
    console.error('Webhook processing failed:', error.message);
    
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to process webhook',
      timestamp: new Date().toISOString()
    });
  }
};

/**
 * Health check for webhook endpoint
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
exports.webhookHealth = (req, res) => {
  res.json({
    status: 'ok',
    endpoint: 'webhook',
    timestamp: new Date().toISOString()
  });
};
