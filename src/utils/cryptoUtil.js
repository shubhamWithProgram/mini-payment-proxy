const crypto = require('crypto');

/**
 * Simple crypto utilities
 */
function hmacSha256(payload, secret) {
  return crypto.createHmac('sha256', secret).update(payload).digest('hex');
}

function randomString(length = 32) {
  return crypto.randomBytes(length).toString('hex');
}

module.exports = { hmacSha256, randomString };
